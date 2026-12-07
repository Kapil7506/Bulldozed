// frontend/src/components/ProductCard.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { add } = useCart();
  const finalPrice = product.price - (product.discount || 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden border-2 border-[#111111] bg-[#fffbee]"
    >
      <Link to={`/products/${product.id}`}>
        <div className="relative flex aspect-[4/4.2] items-center justify-center overflow-hidden bg-[#e8e4d8] p-5">
          <img
            src={product.images?.[0] || "https://via.placeholder.com/400"}
            alt={product.name}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.06]"
          />
          {product.discount > 0 && (
            <span className="absolute left-4 top-4 bg-[#efff00] px-3 py-2 text-[10px] font-black uppercase tracking-wider text-[#111111]">
              -{Math.round((product.discount / product.price) * 100)}%
            </span>
          )}
        </div>
      </Link>
      
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#0087ce]">
          {product.brand || "Bulldozed"}
        </div>
        <Link to={`/products/${product.id}`}>
          <h3 className="mb-3 line-clamp-2 text-lg font-black leading-tight tracking-tight text-[#111111] transition-colors group-hover:text-[#0087ce]">
            {product.name}
          </h3>
        </Link>
        
        <div className="mt-auto flex items-center justify-between border-t border-black/10 pt-4">
          <div>
            <span className="font-sans text-xl font-black">₹{finalPrice.toLocaleString()}</span>
            {product.discount > 0 && (
              <span className="ml-2 text-sm text-black/35 line-through">
                ₹{product.price.toLocaleString()}
              </span>
            )}
          </div>
          <button
            onClick={() => add(product.id, 1)}
            disabled={product.stock === 0}
            className="flex h-11 w-11 items-center justify-center border-2 border-[#111111] bg-[#efff00] text-[#111111] transition-colors hover:bg-[#0087ce] hover:text-white disabled:opacity-30"
            aria-label="Add to cart"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
}