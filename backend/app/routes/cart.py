from fastapi import APIRouter, Depends, HTTPException
from ..database import cart_col, products_col
from ..schemas import CartItemIn, CartUpdateIn
from ..utils.security import get_current_user
from ..utils.helpers import serialize, oid, now

router = APIRouter(prefix="/api/cart", tags=["cart"])

async def _get_or_create(user_id: str) -> dict:
    cart = await cart_col.find_one({"userId": user_id})
    if not cart:
        cart = {"userId": user_id, "items": [], "updatedAt": now()}
        res = await cart_col.insert_one(cart)
        cart["_id"] = res.inserted_id
    return cart

@router.get("")
async def get_cart(user: dict = Depends(get_current_user)):
    cart = await _get_or_create(str(user["_id"]))
    total = sum(i["price"] * i["quantity"] for i in cart["items"])
    return {**serialize(cart), "subtotal": total}

@router.post("")
async def add_to_cart(payload: CartItemIn, user: dict = Depends(get_current_user)):
    p = await products_col.find_one({"_id": oid(payload.productId)})
    if not p:
        raise HTTPException(404, "Product not found")
    cart = await _get_or_create(str(user["_id"]))
    for item in cart["items"]:
        if item["productId"] == payload.productId and item.get("size") == payload.size:
            item["quantity"] += payload.quantity
            break
    else:
        cart["items"].append({
            "productId": payload.productId,
            "name": p["name"],
            "price": p["price"] - p.get("discount", 0),
            "image": p["images"][0] if p.get("images") else None,
            "quantity": payload.quantity,
            "size": payload.size,
            "color": payload.color,
        })
    await cart_col.update_one({"_id": cart["_id"]}, {"$set": {"items": cart["items"], "updatedAt": now()}})
    return serialize(cart)

@router.put("/{item_id}")
async def update_item(item_id: str, payload: CartUpdateIn, user: dict = Depends(get_current_user)):
    cart = await _get_or_create(str(user["_id"]))
    for item in cart["items"]:
        if item["productId"] == item_id:
            item["quantity"] = payload.quantity
            if item["quantity"] <= 0:
                cart["items"].remove(item)
            break
    await cart_col.update_one({"_id": cart["_id"]}, {"$set": {"items": cart["items"]}})
    return serialize(cart)

@router.delete("/{item_id}")
async def remove_item(item_id: str, user: dict = Depends(get_current_user)):
    cart = await _get_or_create(str(user["_id"]))
    cart["items"] = [i for i in cart["items"] if i["productId"] != item_id]
    await cart_col.update_one({"_id": cart["_id"]}, {"$set": {"items": cart["items"]}})
    return serialize(cart)