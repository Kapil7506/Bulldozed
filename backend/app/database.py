from motor.motor_asyncio import AsyncIOMotorClient
from config import settings

client = AsyncIOMotorClient(settings.MONGODB_URL, tz_aware=True)
db = client[settings.DATABASE_NAME]

# Collections
users_col = db["users"]
products_col = db["products"]
categories_col = db["categories"]
orders_col = db["orders"]
cart_col = db["cart"]
reviews_col = db["reviews"]
otp_col = db["otp"]
admin_col = db["admins"]

async def create_indexes():
    await users_col.create_index("email", unique=True)
    await categories_col.create_index("slug", unique=True)
    await products_col.create_index([("name", "text"), ("description", "text")])
    await otp_col.create_index("expiresAt", expireAfterSeconds=0)
    await admin_col.create_index("email", unique=True)