import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, update, remove, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <h1 className="font-display text-5xl mb-4">CART IS EMPTY</h1>
        <p className="text-gray-500 mb-8">Start building your arsenal.</p>
        <Link to="/products" className="btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 md:pt-[110px] md:pb-[5px]">
      <div className="flex items-end justify-between mb-8">
        <h1 className="font-display text-5xl">YOUR CART</h1>
        <button onClick={clear} className="text-sm uppercase tracking-wider text-red-600 hover:text-red-700">
          Clear Cart
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-10">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.productId} className="card p-4 flex gap-4">
              <div className="w-24 h-24 bg-gray-100 shrink-0">
                <img src={item.image || "https://via.placeholder.com/100"} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{item.name}</h3>
                {item.size && <div className="text-sm text-gray-500 mb-2">Size: {item.size}</div>}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => update(item.productId, item.quantity - 1)}
                    className="w-8 h-8 border border-gray-300 font-bold"
                  >
                    −
                  </button>
                  <span className="font-semibold w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => update(item.productId, item.quantity + 1)}
                    className="w-8 h-8 border border-gray-300 font-bold"
                  >
                    +
                  </button>
                  <button
                    onClick={() => remove(item.productId)}
                    className="ml-auto text-sm text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-lg">₹{(item.price * item.quantity).toLocaleString()}</div>
                <div className="text-sm text-gray-500">₹{item.price.toLocaleString()} each</div>
              </div>
            </div>
          ))}
        </div>

        <div className="card p-6 h-fit sticky top-24">
          <h3 className="font-display text-2xl mb-4">ORDER SUMMARY</h3>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Tax (18%)</span><span>₹{tax.toFixed(2)}</span></div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
              <span>Total</span><span>₹{total.toFixed(2)}</span>
            </div>
          </div>
          <button onClick={() => navigate("/checkout")} className="btn-primary w-full">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}