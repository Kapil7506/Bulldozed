from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, EmailStr
from datetime import datetime, timedelta

from app.schemas import CreateAdminSchema
from ..database import users_col, products_col, orders_col, admin_col
from ..utils.security import require_admin, hash_password  # Verify function name in security.py
from ..utils.helpers import serialize, now, oid

router = APIRouter(prefix="/api/admin", tags=["admin"]) #dependencies=[Depends(require_admin)])


@router.get("/dashboard")
async def dashboard():
    total_sales = 0
    async for o in orders_col.find({"paymentStatus": "paid"}):
        total_sales += o["total"]
    return {
        "totalSales": total_sales,
        "totalOrders": await orders_col.count_documents({}),
        "totalUsers": await users_col.count_documents({"role": "customer"}),
        "totalProducts": await products_col.count_documents({}),
    }

# Create a separate admin user
@router.post("/admins")
async def create_admin(data: CreateAdminSchema):
    existing = await users_col.find_one({"email": data.email.lower()})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    admin_doc = {
        "name": data.name,
        "email": data.email.lower(),
        "phone": data.phone,
        "password": hash_password(data.password),
        "role": "admin",
        "isActive": True,
        "createdAt": datetime.now(),
    }
    res = await admin_col.insert_one(admin_doc)
    admin_doc["_id"] = res.inserted_id
    return serialize(admin_doc)

# Optional: View all admins
@router.get("/admins")
async def list_admins():
    cursor = admin_col.find({"role": "admin"}).sort("createdAt", -1)
    return [serialize(a) async for a in cursor]

@router.get("/users")
async def list_users():
    cursor = users_col.find({"role": "customer"}).sort("createdAt", -1)
    return [serialize(u) async for u in cursor]

@router.put("/users/{uid}/toggle")
async def toggle_user(uid: str):
    u = await users_col.find_one({"_id": oid(uid)})
    if not u:
        return {"message": "not found"}
    await users_col.update_one({"_id": u["_id"]}, {"$set": {"isActive": not u.get("isActive", True)}})
    return {"message": "updated"}
