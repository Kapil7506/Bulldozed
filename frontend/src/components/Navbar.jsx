import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent text-[#452817]">
      <div className="mx-auto flex h-[90px] max-w-[1440px] items-center justify-between px-6 md:px-10 relative">
        
        {/* LEFT: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.15em]">
          <Link to="/" className="hover:text-[#C88928] transition-colors">Home</Link>
          <Link to="/products" className="hover:text-[#C88928] transition-colors">All Products</Link>
          <Link to="/about" className="hover:text-[#C88928] transition-colors">About Us</Link>
        </nav>

        {/* CENTER: Brand Logo (Image + Text) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
          <Link to="/" className="flex items-center">
            
            {/* 👇 Replaced SVG Circle with your Image 👇 */}
            <img 
              src="/brand/logoimage.png" 
              alt="Bulldozed Logo" 
              // h-10 makes it a good size to match the text
              className="h-10 w-auto object-contain mix-blend-multiply -mr-1"
            />

            <span className="font-serif text-2xl font-bold tracking-tight text-[#452817]">
              Bulldozed
            </span>
          </Link>
        </div>

        {/* RIGHT: Icons */}
        <div className="flex items-center gap-6">
          {/* Search Icon */}
          <button onClick={() => navigate('/products')} className="text-[#452817] hover:text-[#C88928] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </button>

          {/* User Icon */}
          <Link to={user ? "/profile" : "/login"} className="text-[#452817] hover:text-[#C88928] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </Link>

          {/* Cart Icon */}
          <Link to="/cart" className="relative text-[#452817] hover:text-[#C88928] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#C88928] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}