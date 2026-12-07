from datetime import datetime, timezone
from bson import ObjectId

def oid(v: str) -> ObjectId:
    if not ObjectId.is_valid(v):
        from fastapi import HTTPException
        raise HTTPException(400, "Invalid id")
    return ObjectId(v)

def serialize(doc: dict) -> dict:
    if not doc:
        return doc
    out = {}
    for k, v in doc.items():
        if k == "_id":
            out["id"] = str(v)
        elif isinstance(v, ObjectId):
            out[k] = str(v)
        elif isinstance(v, datetime):
            out[k] = v.isoformat()
        elif isinstance(v, list):
            out[k] = [serialize(i) if isinstance(i, dict) else (str(i) if isinstance(i, ObjectId) else i) for i in v]
        elif isinstance(v, dict):
            out[k] = serialize(v)
        else:
            out[k] = v
    return out

def now() -> datetime:
    return datetime.now(timezone.utc)