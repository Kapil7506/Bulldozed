import os
import uuid
from fastapi import APIRouter, Depends, HTTPException, Query, UploadFile, File
from typing import Optional
from ..database import products_col, categories_col
from ..schemas import ProductIn
from ..utils.security import require_admin
from ..utils.helpers import serialize, oid, now

router = APIRouter(prefix="/api/products", tags=["products"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload", dependencies=[Depends(require_admin)])
async def upload_product_image(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Only image files are allowed")

    ext = os.path.splitext(file.filename)[1] or ".jpg"
    filename = f"{uuid.uuid4().hex}{ext}"
    filepath = os.path.join(UPLOAD_DIR, filename)

    with open(filepath, "wb") as f:
        f.write(await file.read())

    # Update port if your backend runs on a port other than 8000
    return {"url": f"http://localhost:8000/uploads/{filename}"}

@router.get("")
async def list_products(
    search: Optional[str] = None,
    category: Optional[str] = None,
    minPrice: Optional[float] = None,
    maxPrice: Optional[float] = None,
    minRating: Optional[float] = None,
    inStock: Optional[bool] = None,
    brand: Optional[str] = None,
    sort: str = "newest",
    page: int = 1,
    limit: int = 12,
):
    q = {"status": {"$ne": "inactive"}}
    if search:
        q["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}},
            {"brand": {"$regex": search, "$options": "i"}},
        ]
    if category:
        q["categoryId"] = category
    if minPrice is not None or maxPrice is not None:
        q["price"] = {}
        if minPrice is not None:
            q["price"]["$gte"] = minPrice
        if maxPrice is not None:
            q["price"]["$lte"] = maxPrice
    if minRating is not None:
        q["rating"] = {"$gte": minRating}
    if inStock:
        q["stock"] = {"$gt": 0}
    if brand:
        q["brand"] = brand

    sort_map = {
        "price_asc": [("price", 1)],
        "price_desc": [("price", -1)],
        "newest": [("createdAt", -1)],
        "rating": [("rating", -1)],
        "popularity": [("soldCount", -1)],
    }
    cursor = products_col.find(q).sort(sort_map.get(sort, sort_map["newest"]))
    total = await products_col.count_documents(q)
    cursor = cursor.skip((page - 1) * limit).limit(limit)
    items = [serialize(d) async for d in cursor]
    return {"items": items, "total": total, "page": page, "limit": limit}

@router.get("/{pid}")
async def get_product(pid: str):
    p = await products_col.find_one({"_id": oid(pid)})
    if not p:
        raise HTTPException(404, "Product not found")
    return serialize(p)

@router.post("", dependencies=[Depends(require_admin)])
async def create_product(payload: ProductIn):
    doc = payload.model_dump()
    doc["rating"] = 0
    doc["soldCount"] = 0
    doc["createdAt"] = now()
    res = await products_col.insert_one(doc)
    doc["_id"] = res.inserted_id
    return serialize(doc)

@router.put("/{pid}", dependencies=[Depends(require_admin)])
async def update_product(pid: str, payload: ProductIn):
    await products_col.update_one({"_id": oid(pid)}, {"$set": payload.model_dump()})
    p = await products_col.find_one({"_id": oid(pid)})
    return serialize(p)

@router.delete("/{pid}", dependencies=[Depends(require_admin)])
async def delete_product(pid: str):
    await products_col.delete_one({"_id": oid(pid)})
    return {"message": "deleted"}
