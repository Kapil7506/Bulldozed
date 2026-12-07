import { useEffect, useState } from "react";
import API from "../../api/client";
import toast from "react-hot-toast";

const STATUSES = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const load = async () => {
    try {
      const r = await API.get("/api/orders/all");
      setOrders(r.data);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to load orders");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/api/orders/${id}/status`, { status });
      toast.success("Status updated");
      load();
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to update status");
    }
  };

  const openInvoice = async (id, invoiceNumber) => {
    try {
      const res = await API.get(`/api/orders/${id}/invoice`, {
        responseType: "blob",
      });
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener,noreferrer");
      setTimeout(() => window.URL.revokeObjectURL(url), 10000);
    } catch (err) {
      toast.error("Failed to open invoice");
    }
  };

  return (
    <div>
      <h1 className="font-display text-4xl mb-6">ORDERS</h1>
      <div className="bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200">
            <tr className="text-left text-xs uppercase text-gray-500">
              <th className="p-3">Invoice</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-gray-100">
                <td className="p-3 font-mono">{o.invoiceNumber}</td>
                <td className="font-semibold">₹{o.total.toLocaleString()}</td>
                <td>
                  <select
                    value={o.orderStatus}
                    onChange={(e) => updateStatus(o.id, e.target.value)}
                    className="border px-2 py-1 text-xs uppercase font-bold"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="text-gray-500">
                  {new Date(o.createdAt).toLocaleDateString()}
                </td>
                <td>
                  <button
                    type="button"
                    onClick={() => openInvoice(o.id, o.invoiceNumber)}
                    className="text-orange font-semibold hover:underline"
                  >
                    Invoice
                  </button>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="py-10 text-center text-gray-400">
                  No orders
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
