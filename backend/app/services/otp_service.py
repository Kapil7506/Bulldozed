import secrets, hashlib
from datetime import timedelta, timezone
from app.database import otp_col
from app.utils.helpers import now
from config import settings


def _hash(code: str) -> str:
    return hashlib.sha256(code.encode()).hexdigest()

async def create_otp(email: str) -> str:
    code = f"{secrets.randbelow(1_000_000):06d}"
    await otp_col.delete_many({"email": email})
    await otp_col.insert_one({
        "email": email,
        "codeHash": _hash(code),
        "attempts": 0,
        "createdAt": now(),
        "expiresAt": now() + timedelta(minutes=settings.OTP_EXPIRE_MINUTES),
    })
    return code

async def verify_otp(email: str, code: str) -> bool:
    rec = await otp_col.find_one({"email": email})
    if rec["expiresAt"].tzinfo is None:
        rec["expiresAt"] = rec["expiresAt"].replace(tzinfo=timezone.utc)
    if not rec:
        return False
    if rec["expiresAt"] < now():
        await otp_col.delete_one({"_id": rec["_id"]})
        return False
    if rec["attempts"] >= settings.OTP_MAX_ATTEMPTS:
        return False
    if rec["codeHash"] != _hash(code):
        await otp_col.update_one({"_id": rec["_id"]}, {"$inc": {"attempts": 1}})
        return False
    await otp_col.delete_one({"_id": rec["_id"]})
    return True