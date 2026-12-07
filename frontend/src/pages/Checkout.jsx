import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../api/client";
import toast from "react-hot-toast";

export default function Checkout() {
  const { items, subtotal, reload } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const tax = subtotal * 0.18;
  const total = subtotal + tax;
  const [addr, setAddr] = useState({
    fullName: "",
    phone: "",
    line1: "",
    postalCode: "",
    city: "",
    state: "",
    country: "India",
  });

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          size: i.size,
          image: i.image,
        })),
        shippingAddress: addr,
        paymentMethod: "cod",
      };
      const { data } = await API.post("/api/orders", payload);
      toast.success("Order placed!");
      await reload();
      navigate(`/orders/${data.id}`);
    } catch (err) {
      const detail = err.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-[127px] pb-[2px]">
      <h1 className="font-display text-5xl mb-8">CHECKOUT</h1>
      <form onSubmit={submit} className="grid lg:grid-cols-[1fr_400px] gap-10">
        <div className="card p-6">
          <h2 className="font-display text-2xl mb-6">SHIPPING ADDRESS</h2>
          
          {/* REORGANIZED FIELDS */}
          <div className="space-y-4">
            {/* Row 1: Full Name & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="label block">Full Name</label>
                <input
                  required
                  type="text"
                  autoComplete="name"
                  className="input w-full"
                  placeholder="Enter full name"
                  value={addr.fullName}
                  onChange={(e) => setAddr({ ...addr, fullName: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="label block">Phone</label>
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  maxLength={10}
                  className="input w-full"
                  placeholder="10-digit mobile number"
                  value={addr.phone}
                  onChange={(e) => setAddr({ ...addr, phone: e.target.value })}
                />
              </div>
            </div>

            {/* Row 2: Address Line 1 (Full Width) */}
            <div className="space-y-1.5">
              <label className="label block">Address Line 1</label>
              <input
                required
                type="text"
                autoComplete="street-address"
                className="input w-full"
                placeholder="House/Flat No., Building, Street, Area"
                value={addr.line1}
                onChange={(e) => setAddr({ ...addr, line1: e.target.value })}
              />
            </div>

            {/* Row 3: City, State & Postal Code (3 Equal Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="label block">City</label>
                <input
                  required
                  type="text"
                  autoComplete="address-level2"
                  className="input w-full"
                  placeholder="City"
                  value={addr.city}
                  onChange={(e) => setAddr({ ...addr, city: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="label block">State</label>
                <input
                  required
                  type="text"
                  autoComplete="address-level1"
                  className="input w-full"
                  placeholder="State"
                  value={addr.state}
                  onChange={(e) => setAddr({ ...addr, state: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="label block">Postal Code (PIN)</label>
                <input
                  required
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={6}
                  className="input w-full"
                  placeholder="e.g. 400001"
                  value={addr.postalCode}
                  onChange={(e) => setAddr({ ...addr, postalCode: e.target.value })}
                />
              </div>
            </div>

            {/* Row 4: Country */}
            <div className="space-y-1.5">
              <label className="label block">Country</label>
              <input
                required
                type="text"
                autoComplete="country-name"
                className="input w-full"
                value={addr.country}
                onChange={(e) => setAddr({ ...addr, country: e.target.value })}
              />
            </div>
          </div>
          <h2 className="font-display text-2xl mt-10 mb-4">PAYMENT</h2>
          <div className="border-2 border-orange p-4 flex items-center gap-3">
            <input type="radio" checked readOnly />
            <div>
              <div className="font-semibold">Cash on Delivery</div>
              <div className="text-sm text-gray-500">Pay when you receive</div>
            </div>
          </div>
        </div>

        <div className="card p-6 h-fit sticky top-24">
          <h3 className="font-display text-2xl mb-4">ORDER SUMMARY</h3>
          <div className="space-y-3 mb-4 text-sm max-h-60 overflow-y-auto">
            {items.map((i) => (
              <div key={i.productId} className="flex justify-between">
                <span>
                  {i.name} × {i.quantity}
                </span>
                <span className="font-semibold">
                  ₹{(i.price * i.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-sm border-t border-gray-200 pt-3">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tax</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full mt-4 disabled:opacity-50"
          >
            {loading ? "Placing…" : "Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
}