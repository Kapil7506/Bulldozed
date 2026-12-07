from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import Response
from ..database import orders_col, cart_col, users_col
from ..schemas import PlaceOrderIn, StatusUpdateIn
from ..utils.security import get_current_user, require_admin
from ..utils.helpers import serialize, now, oid
from ..services.invoice_service import build_invoice_pdf
from ..services.email_service import send_email

router = APIRouter(prefix="/api/orders", tags=["orders"])

TAX_RATE = 0.18

@router.post("")
async def place_order(payload: PlaceOrderIn, user: dict = Depends(get_current_user)):
    if not payload.items:
        raise HTTPException(400, "Cart is empty")
    subtotal = sum(i.price * i.quantity for i in payload.items)
    discount = 0
    tax = round(subtotal * TAX_RATE, 2)
    total = round(subtotal - discount + tax, 2)
    count = await orders_col.count_documents({})
    invoice_number = f"INV-{10001 + count}"
    order = {
        "userId": str(user["_id"]),
        "items": [i.model_dump() for i in payload.items],
        "shippingAddress": payload.shippingAddress.model_dump(),
        "subtotal": subtotal,
        "discount": discount,
        "tax": tax,
        "total": total,
        "paymentMethod": payload.paymentMethod,
        "paymentStatus": "paid" if payload.paymentMethod == "mock" else "pending",
        "orderStatus": "pending",
        "invoiceNumber": invoice_number,
        "createdAt": now(),
    }
    res = await orders_col.insert_one(order)
    order["_id"] = res.inserted_id
    await cart_col.delete_one({"userId": str(user["_id"])})
    try:
        send_email(
            user["email"],
            f"Order {invoice_number} placed",
            f"<h2>Thanks {user['name']}!</h2><p>Your order <b>{invoice_number}</b> has been placed. Total: INR {total}</p>",
        )
    except Exception as e:
        print("mail err:", e)
    return serialize(order)

@router.get("")
async def my_orders(user: dict = Depends(get_current_user)):
    cursor = orders_col.find({"userId": str(user["_id"])}).sort("createdAt", -1)
    return [serialize(o) async for o in cursor]

@router.get("/all", dependencies=[Depends(require_admin)])
async def all_orders():
    cursor = orders_col.find().sort("createdAt", -1)
    return [serialize(o) async for o in cursor]

@router.get("/{order_id}")
async def get_order(order_id: str, user: dict = Depends(get_current_user)):
    o = await orders_col.find_one({"_id": oid(order_id)})
    if not o:
        raise HTTPException(404, "Order not found")
    if user["role"] != "admin" and o["userId"] != str(user["_id"]):
        raise HTTPException(403, "Forbidden")
    return serialize(o)

@router.put("/{order_id}/status", dependencies=[Depends(require_admin)])
async def update_status(order_id: str, payload: StatusUpdateIn):
    await orders_col.update_one({"_id": oid(order_id)}, {"$set": {"orderStatus": payload.status}})
    o = await orders_col.find_one({"_id": oid(order_id)})
    return serialize(o)

@router.get("/{order_id}/invoice")
async def download_invoice(order_id: str, user: dict = Depends(get_current_user)):
    o = await orders_col.find_one({"_id": oid(order_id)})
    if not o:
        raise HTTPException(404, "Order not found")
    if user["role"] != "admin" and o["userId"] != str(user["_id"]):
        raise HTTPException(403, "Forbidden")
    pdf = build_invoice_pdf(o)
    return Response(
        content=pdf,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{o["invoiceNumber"]}.pdf"'},
    )