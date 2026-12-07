import { useEffect, useState } from "react";
import API from "../../api/client";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/api/admin/dashboard").then((r) => setStats(r.data));
    API.get("/api/orders/all").then((r) => setOrders(r.data.slice(0, 5)));
  }, []);

  const cards = stats
    ? [
        { label: "Total Sales", value: `₹${stats.totalSales.toLocaleString()}`, color: "bg-gray-600" },
        { label: "Orders", value: stats.totalOrders, color: "bg-ink" },
        { label: "Users", value: stats.totalUsers, color: "bg-blue" },
        { label: "Products", value: stats.totalProducts, color: "bg-gray-700" },
      ]
    : [];

  return (
    <div>
      <h1 className="font-display text-4xl mb-8">DASHBOARD</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {cards.map((c) => (
          <div key={c.label} className={`${c.color} text-white p-6`}>
            <div className="text-xs uppercase tracking-widest opacity-70 mb-2">{c.label}</div>
            <div className="font-display text-4xl">{c.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6">
        <h2 className="font-display text-2xl mb-4">RECENT ORDERS</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200">
              <tr className="text-left text-xs uppercase text-gray-500">
                <th className="py-2">Invoice</th>
                <th>Status</th>
                <th>Total</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-gray-100">
                  <td className="py-3 font-mono">{o.invoiceNumber}</td>
                  <td className="uppercase text-xs font-bold">{o.orderStatus}</td>
                  <td className="font-semibold">₹{o.total.toLocaleString()}</td>
                  <td className="text-gray-500">{new Date(o.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={4} className="py-10 text-center text-gray-400">No orders yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}