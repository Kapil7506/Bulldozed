import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../api/client";
import toast from "react-hot-toast";

export default function VerifyOTP() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const verify = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/api/auth/verify-otp", { email, code });
      toast.success("Account verified! Please login.");
      navigate("/login");
    } catch (e) {
      toast.error(e.response?.data?.detail || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    try {
      await API.post("/api/auth/resend-otp", { email });
      toast.success("OTP resent");
    } catch {
      toast.error("Could not resend");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="font-display text-5xl mb-2 text-center">VERIFY EMAIL</h1>
        <p className="text-gray-500 text-center mb-8">
          Enter the 6-digit code sent to <span className="font-semibold text-ink">{email}</span>
        </p>
        <form onSubmit={verify} className="card p-8 space-y-4">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            className="input text-center text-3xl tracking-[0.5em] font-mono"
            placeholder="000000"
            maxLength={6}
            required
          />
          <button disabled={loading || code.length !== 6} className="btn-primary w-full disabled:opacity-50">
            {loading ? "Verifying…" : "Verify"}
          </button>
          <button type="button" onClick={resend} className="text-sm text-orange w-full text-center">
            Didn't receive? Resend OTP
          </button>
        </form>
      </div>
    </div>
  );
}