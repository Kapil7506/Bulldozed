from fastapi import APIRouter, Depends, HTTPException
from ..database import categories_col
from ..schemas import CategoryIn
from ..utils.security import require_admin
from ..utils.helpers import serialize, oid

router = APIRouter(prefix="/api/categories", tags=["categories"])

@router.get("")
async def list_categories():
    cursor = categories_col.find({"isActive": True})
    return [serialize(c) async for c in cursor]

@router.post("", dependencies=[Depends(require_admin)])
async def create_category(payload: CategoryIn):
    if await categories_col.find_one({"slug": payload.slug}):
        raise HTTPException(400, "Slug exists")
    res = await categories_col.insert_one(payload.model_dump())
    doc = payload.model_dump()
    doc["_id"] = res.inserted_id
    return serialize(doc)

@router.put("/{cid}", dependencies=[Depends(require_admin)])
async def update_category(cid: str, payload: CategoryIn):
    await categories_col.update_one({"_id": oid(cid)}, {"$set": payload.model_dump()})
    c = await categories_col.find_one({"_id": oid(cid)})
    return serialize(c)

@router.delete("/{cid}", dependencies=[Depends(require_admin)])
async def delete_category(cid: str):
    await categories_col.delete_one({"_id": oid(cid)})
    return {"message": "deleted"}