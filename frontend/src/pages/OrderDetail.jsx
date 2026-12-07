import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/client";
import Loader from "../components/Loader";

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    API.get(`/api/orders/${id}`).then((r) => setOrder(r.data));
  }, [id]);

  const downloadInvoice = async () => {
    const res = await API.get(`/api/orders/${id}/invoice`, { responseType: "blob" });
    const url = URL.createObjectURL(res.data);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${order.invoiceNumber}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!order) return <Loader text="Loading order" />;

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-10">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-display text-5xl">ORDER #{order.invoiceNumber}</h1>
          <p className="text-gray-500 mt-2">{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <button onClick={downloadInvoice} className="btn-dark">
          Download Invoice
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="card p-6">
          <h3 className="font-display text-xl mb-3">SHIPPING ADDRESS</h3>
          <div className="text-sm space-y-1 text-gray-600">
            <div className="font-semibold text-ink">{order.shippingAddress.fullName}</div>
            <div>{order.shippingAddress.line1}</div>
            <div>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</div>
            <div>{order.shippingAddress.phone}</div>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="font-display text-xl mb-3">STATUS</h3>
          <div className="text-sm space-y-1">
            <div>Order: <span className="font-semibold uppercase">{order.orderStatus}</span></div>
            <div>Payment: <span className="font-semibold uppercase">{order.paymentStatus}</span></div>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-display text-xl mb-4">ITEMS</h3>
        <div className="space-y-3">
          {order.items.map((i, idx) => (
            <div key={idx} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
              <div>
                <div className="font-semibold">{i.name}</div>
                <div className="text-sm text-gray-500">Qty: {i.quantity}{i.size && ` • Size: ${i.size}`}</div>
              </div>
              <div className="font-semibold">₹{(i.price * i.quantity).toLocaleString()}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t border-gray-200 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₹{order.subtotal.toLocaleString()}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Tax</span><span>₹{order.tax.toFixed(2)}</span></div>
          <div className="flex justify-between text-lg font-bold pt-2">
            <span>Total</span><span>₹{order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}