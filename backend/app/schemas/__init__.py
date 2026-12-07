from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime

class RegisterIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=20)
    password: str = Field(min_length=6)

class VerifyOTPIn(BaseModel):
    email: EmailStr
    code: str

class ResendOTPIn(BaseModel):
    email: EmailStr

class LoginIn(BaseModel):
    email: EmailStr
    password: str

class Address(BaseModel):
    fullName: str
    line1: str
    city: str
    state: Optional[str] = ""
    postalCode: str
    country: str = "India"
    phone: str

class ProductIn(BaseModel):
    name: str
    description: str = ""
    price: float
    discount: float = 0
    categoryId: Optional[str] = None
    brand: str = ""
    stock: int = 0
    sku: str = ""
    images: List[str] = []
    model3d: Optional[str] = None
    sizes: List[str] = []
    colors: List[str] = []
    status: str = "active"

class CategoryIn(BaseModel):
    name: str
    slug: str
    description: str = ""
    image: str = ""
    isActive: bool = True

class CartItemIn(BaseModel):
    productId: str
    quantity: int = 1
    size: Optional[str] = None
    color: Optional[str] = None

class CartUpdateIn(BaseModel):
    quantity: int

class OrderItemIn(BaseModel):
    productId: str
    name: str
    price: float
    quantity: int
    size: Optional[str] = None
    color: Optional[str] = None
    image: Optional[str] = None

class PlaceOrderIn(BaseModel):
    items: List[OrderItemIn]
    shippingAddress: Address
    paymentMethod: str = "cod"

class StatusUpdateIn(BaseModel):
    status: str

class AdminLoginSchema(BaseModel):
    email: EmailStr
    password: str

class CreateAdminSchema(BaseModel):
    name: str
    email: EmailStr
    phone: str = ""
    password: str