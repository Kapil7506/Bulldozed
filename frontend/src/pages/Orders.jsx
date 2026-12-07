import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/client";
import Loader from "../components/Loader";

const statusColor = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  processing: "bg-purple-100 text-purple-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/api/orders").then((r) => setOrders(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader text="Loading orders" />;

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <h1 className="font-display text-5xl mb-4">NO ORDERS YET</h1>
        <Link to="/products" className="btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-10">
      <h1 className="font-display text-5xl mb-8">MY ORDERS</h1>
      <div className="space-y-4">
        {orders.map((o) => (
          <Link key={o.id} to={`/orders/${o.id}`} className="card p-6 block hover:shadow-lg transition-shadow">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-display text-xl">#{o.invoiceNumber}</div>
                <div className="text-sm text-gray-500">{new Date(o.createdAt).toLocaleDateString()}</div>
              </div>
              <div className={`px-3 py-1 text-xs uppercase font-bold rounded ${statusColor[o.orderStatus]}`}>
                {o.orderStatus}
              </div>
              <div className="font-bold text-lg">₹{o.total.toLocaleString()}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}