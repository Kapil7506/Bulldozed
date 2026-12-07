// frontend/src/pages/admin/AdminLogin.jsx
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import API from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

export default function AdminLogin() {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await API.post("/api/auth/admin/login", data);
      if (res.data.user.role !== "admin") {
        return toast.error("Not an admin account");
      }
      const token = res.data.access_token || res.data.token;
      login(token, res.data.user);
      navigate("/admin/dashboard");
    } catch (e) {
      toast.error(e.response?.data?.detail || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Brand Side */}
      <div className="hidden lg:flex w-1/2 bg-brand-offwhite border-r-4 border-brand-black items-center justify-center p-12">
        <img src="/brand/BULLDOZED.png" alt="Bulldozed" className="max-w-md w-full" />
      </div>

      {/* Right Login Form */}
      <div className="w-full lg:w-1/2 bg-brand-offwhite flex items-center justify-center px-8">
        <div className="w-full max-w-md">
          <h1 className="font-display text-5xl mb-2">ADMIN PORTAL</h1>
          <p className="text-gray-500 mb-8 font-bold uppercase tracking-widest text-sm">Restricted Access</p>
          
          <form onSubmit={handleSubmit(onSubmit)} className="bg-white border-2 border-brand-black shadow-brutal p-8 space-y-5">
            <div>
              <label className="block text-sm font-bold uppercase mb-1">Email</label>
              <input type="email" required {...register("email")} className="w-full px-4 py-3 border-2 border-brand-black focus:outline-none focus:border-brand-blue" />
            </div>
            <div>
              <label className="block text-sm font-bold uppercase mb-1">Password</label>
              <input type="password" required {...register("password")} className="w-full px-4 py-3 border-2 border-brand-black focus:outline-none focus:border-brand-blue" />
            </div>
            <button className="w-full bg-brand-yellow text-brand-black font-bold uppercase text-lg py-3 border-2 border-brand-black shadow-brutal hover:-translate-y-1 transition-transform">
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
