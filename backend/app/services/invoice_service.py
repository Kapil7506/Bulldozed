from reportlab.lib.pagesizes import A4  # type: ignore[reportMissingModuleSource]
from reportlab.pdfgen import canvas  # type: ignore[reportMissingModuleSource]
from reportlab.lib import colors  # type: ignore[reportMissingModuleSource]
from io import BytesIO

def build_invoice_pdf(order: dict) -> bytes:
    buf = BytesIO()
    c = canvas.Canvas(buf, pagesize=A4)
    w, h = A4
    c.setFillColor(colors.HexColor("#0b0b0b"))
    c.rect(0, h-100, w, 100, fill=1, stroke=0)
    c.setFillColor(colors.HexColor("#ff6a00"))
    c.setFont("Helvetica-Bold", 28)
    c.drawString(40, h-65, "BULLDOZED")
    c.setFillColor(colors.white)
    c.setFont("Helvetica", 11)
    c.drawString(40, h-88, f"Invoice #{order['invoiceNumber']}")

    c.setFillColor(colors.black)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(40, h-140, "Customer")
    c.setFont("Helvetica", 10)
    c.drawString(40, h-158, order["shippingAddress"].get("fullName", ""))
    c.drawString(40, h-172, order["shippingAddress"].get("line1", ""))
    c.drawString(40, h-186, order["shippingAddress"].get("city", ""))
    c.drawString(40, h-200, order["shippingAddress"].get("phone", ""))

    y = h-240
    c.setFont("Helvetica-Bold", 11)
    c.drawString(40, y, "Product")
    c.drawString(380, y, "Qty")
    c.drawString(430, y, "Price")
    c.line(40, y-6, w-40, y-6)
    y -= 24
    c.setFont("Helvetica", 10)
    for item in order["items"]:
        c.drawString(40, y, item["name"][:40])
        c.drawString(380, y, str(item["quantity"]))
        c.drawString(430, y, f"INR {item['price']*item['quantity']:.2f}")
        y -= 18

    y -= 20
    c.line(300, y, w-40, y)
    y -= 20
    rows = [
        ("Subtotal", order["subtotal"]),
        ("Discount", -order["discount"]),
        ("Tax", order["tax"]),
        ("Total", order["total"]),
    ]
    for label, val in rows:
        c.setFont("Helvetica-Bold" if label == "Total" else "Helvetica", 11)
        c.drawString(300, y, label)
        c.drawString(430, y, f"INR {val:.2f}")
        y -= 18

    c.showPage()
    c.save()
    return buf.getvalue()