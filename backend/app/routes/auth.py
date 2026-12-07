from datetime import datetime, timedelta
from fastapi import APIRouter, HTTPException
from ..database import users_col, admin_col
from ..schemas import AdminLoginSchema, RegisterIn, VerifyOTPIn, LoginIn, ResendOTPIn
from ..utils.security import hash_password, verify_password, create_access_token
from ..utils.helpers import serialize, now, oid
from ..services.otp_service import create_otp, verify_otp
from ..services.email_service import send_otp_email

router = APIRouter(prefix="/api/auth", tags=["auth"])

@router.post("/register")
async def register(payload: RegisterIn):
    existing = await users_col.find_one({"email": payload.email.lower()})
    if existing:
        raise HTTPException(400, "Email already registered")
    user = {
        "name": payload.name,
        "email": payload.email.lower(),
        "phone": payload.phone,
        "password": hash_password(payload.password),
        "role": "customer",
        "isVerified": False,
        "isActive": True,
        "addresses": [],
        "createdAt": datetime.now(),
    }
    res = await users_col.insert_one(user)
    code = await create_otp(payload.email.lower())
    try:
        send_otp_email(payload.email, code)
    except Exception as e:
        print("email fail:", e)
    return {"message": "Registered. OTP sent.", "userId": str(res.inserted_id)}

@router.post("/verify-otp")
async def verify(payload: VerifyOTPIn):
    user = await users_col.find_one({"email": payload.email.lower()})
    if not user:
        raise HTTPException(404, "User not found")
    if user.get("isVerified"):
        return {"message": "Already verified"}
    ok = await verify_otp(payload.email.lower(), payload.code)
    if not ok:
        raise HTTPException(400, "Invalid or expired OTP")
    await users_col.update_one({"_id": user["_id"]}, {"$set": {"isVerified": True}})
    return {"message": "Account activated"}

@router.post("/resend-otp")
async def resend(payload: ResendOTPIn):
    user = await users_col.find_one({"email": payload.email.lower()})
    if not user:
        raise HTTPException(404, "User not found")
    code = await create_otp(payload.email.lower())
    send_otp_email(payload.email, code)
    return {"message": "OTP resent"}

@router.post("/login")
async def login(payload: LoginIn):
    user = await users_col.find_one({"email": payload.email.lower()})
    if not user or not verify_password(payload.password, user["password"]):
        raise HTTPException(401, "Invalid credentials")
    if not user.get("isVerified"):
        raise HTTPException(403, "Please verify your email first")
    if not user.get("isActive", True):
        raise HTTPException(403, "Account deactivated")
    token = create_access_token({"sub": str(user["_id"]), "role": user["role"]})
    return {
        "token": token,
        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"],
            "phone": user["phone"],
            "role": user["role"],
        },
    }

# 1. Admin Login
@router.post("/admin/login")
async def admin_login(data: AdminLoginSchema):
    admin = await admin_col.find_one({"email": data.email.lower(), "role": "admin"})
    if not admin:
        raise HTTPException(status_code=401, detail="Invalid admin credentials")

    if not admin.get("isActive", True):
        raise HTTPException(status_code=403, detail="Admin account is disabled")

    token = create_access_token(
        data={"sub": str(admin["_id"]), "role": "admin"}
    )
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": serialize(admin)
    }
