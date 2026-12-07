
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api/client";
import toast from "react-hot-toast";

export default function Register() {
  const { register, handleSubmit, watch } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const pw = watch("password");

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword)
      return toast.error("Passwords don't match");

    setLoading(true);

    try {
      await API.post("/api/auth/register", {
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: data.password,
      });

      toast.success("Check your email for OTP");
      navigate("/verify-otp", { state: { email: data.email } });
    } catch (e) {
      toast.error(e.response?.data?.detail || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full h-12 px-4 rounded-md border border-[#B8B5AF] bg-[#F5F4F1] text-[#292825] text-sm outline-none transition-all duration-300 placeholder:text-[#99958E] focus:border-[#65676A] focus:ring-2 focus:ring-[#A7A9AC]/30";

  const labelStyle =
    "mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#55524D]";

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-[#D6D3CE] px-4 py-24 sm:px-16">

      <div className="w-full max-w-[480px]">

        {/* Heading */}
        <div className="mb-8 text-center">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#77736D]">
            Bulldozed / Membership
          </p>

          <h1 className="font-display text-4xl font-bold tracking-wide text-[#292825] sm:text-5xl">
            JOIN THE CREW
          </h1>

          <p className="mt-3 text-sm text-[#65615B]">
            Create your Bulldozed account
          </p>
        </div>

        {/* Registration Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full space-y-5 rounded-xl border border-[#B8B5AF] bg-[#E9E7E2] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.08)] sm:p-9"
        >

          <div className="w-full">
            <label className={labelStyle}>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              required
              {...register("name")}
              className={inputStyle}
            />
          </div>

          <div className="w-full">
            <label className={labelStyle}>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              {...register("email")}
              className={inputStyle}
            />
          </div>

          <div className="w-full">
            <label className={labelStyle}>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              autoComplete="tel"
              required
              {...register("phone")}
              className={inputStyle}
            />
          </div>

          <div className="w-full">
            <label className={labelStyle}>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={6}
              required
              {...register("password")}
              className={inputStyle}
            />
            <p className="mt-2 text-[10px] text-[#85817A]">
              Minimum 6 characters
            </p>
          </div>

          <div className="w-full">
            <label className={labelStyle}>Confirm Password</label>
            <input
              type="password"
              placeholder="Re-enter your password"
              autoComplete="new-password"
              minLength={6}
              required
              {...register("confirmPassword")}
              className={inputStyle}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full items-center justify-center rounded-md bg-[#292825] px-6 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-[#55585B] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <div className="border-t border-[#C5C1BA] pt-5 text-center text-sm text-[#65615B]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-[#292825] underline decoration-[#A7A9AC] underline-offset-4 hover:text-[#77736D]"
            >
              Login
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}
