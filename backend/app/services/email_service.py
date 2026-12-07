import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from config import settings

def send_email(to: str, subject: str, html: str):
    if not settings.SMTP_USER:
        print(f"[DEV EMAIL] To={to} Subject={subject}\n{html}")
        return
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = settings.FROM_EMAIL
    msg["To"] = to
    msg.attach(MIMEText(html, "html"))
    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as s:
        s.starttls()
        s.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        s.send_message(msg)

def send_otp_email(to: str, code: str):
    # Print OTP directly to the terminal for local testing
    print(f"\n==========================================")
    print(f"TEST OTP for {to}: {code}")
    print(f"==========================================\n")
    return

    html = f"""
    <div style="font-family:Arial;background:#0b0b0b;padding:32px;color:#fff">
      <h2 style="color:#ff6a00">BULLDOZED</h2>
      <p>Your verification code:</p>
      <h1 style="letter-spacing:8px">{code}</h1>
      <p>Expires in {settings.OTP_EXPIRE_MINUTES} minutes.</p>
    </div>"""
    send_email(to, "Your Bulldozed OTP", html)