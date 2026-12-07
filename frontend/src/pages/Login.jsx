import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api/client";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await API.post("/api/auth/login", data);
      login(res.data.token, res.data.user);
      toast.success(`Welcome back, ${res.data.user.name}!`);
      navigate(res.data.user.role === "admin" ? "/admin/dashboard" : "/");
    } catch (e) {
      toast.error(e.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4" style={{ paddingTop: '9rem', paddingBottom: '3rem' }}>
      <div className="w-full max-w-md">
        <h1 className="font-display text-5xl mb-2 text-center">WELCOME BACK</h1>
        <p className="text-gray-500 text-center mb-8">Sign in to your account</p>
        <form onSubmit={handleSubmit(onSubmit)} className="card p-8 md:p-10 space-y-6">
          <div className="space-y-1.5">
            <label className="label block font-medium text-gray-700">Email</label>
            <input 
              type="email" 
              required 
              {...register("email")} 
              className="input w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition" 
            />
          </div>

          <div className="space-y-1.5">
            <label className="label block font-medium text-gray-700">Password</label>
            <input 
              type="password" 
              required 
              {...register("password")} 
              className="input w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition" 
            />
          </div>

          <div className="pt-2">
            <button disabled={loading} className="btn-primary w-full py-3">
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </div>

          <div className="text-center text-sm text-gray-500 pt-2">
            No account?{" "}
            <Link to="/register" className="text-blue-500 font-semibold hover:underline">
              Register
            </Link>
          </div>
        </form>


      </div>
    </div>
  );
}