import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import ToastProvider from "./context/ToastContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute, { AdminRoute } from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOTP from "./pages/VerifyOTP";

import AdminLayout from "./pages/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminUsers from "./pages/admin/AdminUsers";

function CustomerShell({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <CartProvider>
            <Routes>
              {/* Customer */}
              <Route path="/" element={<CustomerShell><Home /></CustomerShell>} />
              <Route path="/products" element={<CustomerShell><Products /></CustomerShell>} />
              <Route path="/products/:id" element={<CustomerShell><ProductDetail /></CustomerShell>} />
              <Route path="/login" element={<CustomerShell><Login /></CustomerShell>} />
              <Route path="/register" element={<CustomerShell><Register /></CustomerShell>} />
              <Route path="/verify-otp" element={<CustomerShell><VerifyOTP /></CustomerShell>} />

              <Route path="/cart" element={<CustomerShell><ProtectedRoute><Cart /></ProtectedRoute></CustomerShell>} />
              <Route path="/checkout" element={<CustomerShell><ProtectedRoute><Checkout /></ProtectedRoute></CustomerShell>} />
              <Route path="/orders" element={<CustomerShell><ProtectedRoute><Orders /></ProtectedRoute></CustomerShell>} />
              <Route path="/orders/:id" element={<CustomerShell><ProtectedRoute><OrderDetail /></ProtectedRoute></CustomerShell>} />
              <Route path="/profile" element={<CustomerShell><ProtectedRoute><Profile /></ProtectedRoute></CustomerShell>} />

              {/* Admin */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
                <Route index element={<AdminDashboard />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="users" element={<AdminUsers />} />
              </Route>
            </Routes>
          </CartProvider>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}