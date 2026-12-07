# BULLDOZED Backend

FastAPI and MongoDB backend for the BULLDOZED e-commerce application. It provides customer authentication, product and category management, persistent shopping carts, order processing, admin operations, file uploads, and PDF invoices.

## Tech Stack

- FastAPI
- Uvicorn
- MongoDB
- Motor async MongoDB driver
- Pydantic and Pydantic Settings
- python-jose for JWT authentication
- Passlib and bcrypt for password hashing
- ReportLab for PDF invoices
- SlowAPI for rate limiting support
- pytest for tests

## Project Structure

```text
backend/
|-- app/
|   |-- main.py                 # FastAPI application and route registration
|   |-- database.py             # MongoDB connection and collections
|   |-- routes/
|   |   |-- auth.py             # Registration, OTP, login, and admin login
|   |   |-- products.py         # Product listing, details, CRUD, and uploads
|   |   |-- categories.py       # Category CRUD
|   |   |-- cart.py             # Persistent customer cart
|   |   |-- orders.py           # Order creation, history, status, and invoices
|   |   `-- admin.py            # Dashboard and admin user management
|   |-- schemas/
|   |   `-- __init__.py         # Pydantic request and response schemas
|   |-- services/
|   |   |-- otp_service.py      # OTP creation and verification
|   |   |-- email_service.py    # SMTP and development email handling
|   |   `-- invoice_service.py  # PDF invoice generation
|   `-- utils/
|       |-- security.py         # Password hashing and JWT authorization
|       `-- helpers.py          # ObjectId conversion and serialization
|-- uploads/                    # Uploaded product images
|-- config.py                   # Environment configuration
|-- requirements.txt            # Python dependencies
`-- .env                        # Local environment variables
```

## Prerequisites

- Python 3.10 or newer
- MongoDB running locally or a MongoDB connection URL
- A virtual environment is recommended

## Installation

Open PowerShell from the project root:

```powershell
cd d:\Bulldozed_gum\backend
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
```

If PowerShell blocks environment activation, enable scripts for the current user:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

## Environment Configuration

Configure the backend in `backend/.env`:

```env
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=bulldozed
JWT_SECRET=replace-with-a-long-random-secret
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080

SMTP_HOST=localhost
SMTP_PORT=1025
SMTP_USER=test
SMTP_PASSWORD=test
FROM_EMAIL=no-reply@bulldozed.com

CORS_ORIGINS=http://localhost:5173,http://localhost:3000
OTP_EXPIRE_MINUTES=5
OTP_MAX_ATTEMPTS=5
```

For a production deployment:

- Replace `JWT_SECRET` with a secure random value.
- Use TLS or a secure MongoDB connection URL.
- Configure a real SMTP server.
- Restrict `CORS_ORIGINS` to trusted frontend domains.
- Do not commit secrets or real credentials to source control.

## Running the API

From the backend directory:

```powershell
cd d:\Bulldozed_gum\backend
.\venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Once running:

- API root: http://localhost:8000
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
- Uploaded files: http://localhost:8000/uploads/

The application creates required MongoDB indexes during startup.

## MongoDB Collections

The backend uses the following collections:

- `users` - Customer accounts
- `admins` - Administrator accounts
- `products` - Product catalog
- `categories` - Product categories
- `cart` - Persistent customer carts
- `orders` - Customer orders
- `reviews` - Product reviews
- `otp` - Email verification OTP records

Indexes:

- Unique email index for users
- Unique email index for administrators
- Unique slug index for categories
- Text index for product names and descriptions
- Expiring index for OTP records

## Authentication

Customer and administrator passwords are hashed before storage.

Protected endpoints require an HTTP bearer token:

```http
Authorization: Bearer <jwt-token>
```

JWT payloads contain the user or administrator ID and role.

The default JWT lifetime is 7 days (`10080` minutes), but this can be configured with `ACCESS_TOKEN_EXPIRE_MINUTES`.

## API Routes

### Authentication

| Method | Route | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a customer | Public |
| POST | `/api/auth/verify-otp` | Verify a registration OTP | Public |
| POST | `/api/auth/resend-otp` | Resend a registration OTP | Public |
| POST | `/api/auth/login` | Log in a customer | Public |
| POST | `/api/auth/admin/login` | Log in an administrator | Public |

OTP codes are time-limited and use a maximum attempt count.

### Products

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/api/products` | List and filter products | Public |
| GET | `/api/products/{product_id}` | Get a product | Public |
| POST | `/api/products` | Create a product | Admin |
| PUT | `/api/products/{product_id}` | Update a product | Admin |
| DELETE | `/api/products/{product_id}` | Delete a product | Admin |
| POST | `/api/products/upload` | Upload a product image | Admin |

Product listing supports:

- `search`
- `category`
- `minPrice`
- `maxPrice`
- `minRating`
- `inStock`
- `brand`
- `sort`
- `page`
- `limit`

Supported sort values are `newest`, `price_asc`, `price_desc`, `rating`, and `popularity`.

### Categories

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/api/categories` | List active categories | Public |
| POST | `/api/categories` | Create a category | Admin |
| PUT | `/api/categories/{category_id}` | Update a category | Admin |
| DELETE | `/api/categories/{category_id}` | Delete a category | Admin |

### Cart

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/api/cart` | Get the customer's cart | Customer |
| POST | `/api/cart` | Add or increase a cart item | Customer |
| PUT | `/api/cart/{product_id}` | Update item quantity | Customer |
| DELETE | `/api/cart/{product_id}` | Remove an item | Customer |

Setting an item quantity to zero or less removes it from the cart.

### Orders

| Method | Route | Description | Access |
|---|---|---|---|
| POST | `/api/orders` | Place an order | Customer |
| GET | `/api/orders` | List the customer's orders | Customer |
| GET | `/api/orders/all` | List all orders | Admin |
| GET | `/api/orders/{order_id}` | Get an order | Owner or Admin |
| PUT | `/api/orders/{order_id}/status` | Update order status | Admin |
| GET | `/api/orders/{order_id}/invoice` | Download an invoice PDF | Owner or Admin |

Orders are created with:

- Subtotal
- 18% tax
- Total amount
- Shipping address
- Payment method
- Invoice number
- Order status

The default checkout flow uses Cash on Delivery.

### Admin

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/api/admin/dashboard` | Get dashboard statistics | Admin |
| POST | `/api/admin/admins` | Create an administrator | Admin |
| GET | `/api/admin/admins` | List administrators | Admin |
| GET | `/api/admin/users` | List customers | Admin |
| PUT | `/api/admin/users/{user_id}/toggle` | Activate or deactivate a customer | Admin |

Supported order statuses include:

- `pending`
- `confirmed`
- `processing`
- `shipped`
- `delivered`
- `cancelled`

## File Uploads

Product images are uploaded with `multipart/form-data`.

Example field:

```text
file=<image-file>
```

Files are stored in `backend/uploads/` and exposed through `/uploads/`. Image filenames are generated as random UUIDs. Other file types are rejected.

## OTP and Email Behavior

Registration creates a hashed OTP record in MongoDB.

The current development implementation:

- Prints the OTP code to the backend terminal
- Deletes previous OTP records for the same email
- Sets a configurable expiration time
- Limits the number of verification attempts

The HTML SMTP email function is available for production configuration.

## Invoice PDFs

Each order is assigned an invoice number in the format:

```text
INV-10001
INV-10002
INV-10003
```

The invoice endpoint returns an attachment using `application/pdf`.

## Testing

Run the test suite from the backend directory:

```powershell
pytest
```

Use test environment variables and a separate test database when adding integration tests.

## Common Troubleshooting

### MongoDB connection failures

- Confirm MongoDB is running.
- Verify `MONGODB_URL`.
- For a remote database, verify network access and credentials.

### Port 8000 is unavailable

Start Uvicorn on a different port:

```powershell
uvicorn app.main:app --reload --port 8001
```

Update `VITE_API_URL` in the frontend when the API port changes.

### Uploaded images are missing

Confirm that `backend/uploads/` exists and that the backend process is started from the backend directory.

### 401 Unauthorized

- Confirm the bearer token is present.
- Verify that the token has not expired.
- Check that `JWT_SECRET` and `JWT_ALGORITHM` match the values used to create the token.

### 403 Forbidden

The endpoint requires a verified active account or an administrator role.
