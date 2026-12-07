import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { to: "/admin/dashboard", label: "Dashboard", icon: "▦" },
    { to: "/admin/products", label: "Products", icon: "📦" },
    { to: "/admin/categories", label: "Categories", icon: "🗂" },
    { to: "/admin/orders", label: "Orders", icon: "📋" },
    { to: "/admin/users", label: "Users", icon: "👥" },
  ];

  return (
    <div className="min-h-screen flex bg-fog">
      <aside className="w-64 bg-ink text-white flex flex-col p-6 shrink-0">
        <Link to="/" className="font-display text-2xl mb-10">
          BULL<span className="text-orange">DOZED</span>
          <div className="text-xs tracking-widest text-gray-500 mt-1">ADMIN</div>
        </Link>
        <nav className="space-y-1 flex-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 text-sm uppercase tracking-wider transition-colors ${
                  isActive ? "bg-gray-600 text-white" : "hover:bg-white/5"
                }`
              }
            >
              <span>{l.icon}</span>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 pt-4 mt-4">
          <div className="text-sm mb-3 text-gray-400">{user?.email}</div>
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="text-sm text-red-400 hover:text-red-300"
          >
            Logout →
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-x-auto">
        <Outlet />
      </main>
    </div>
  );
}