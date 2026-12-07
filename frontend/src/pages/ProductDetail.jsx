import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/client";
import { useCart } from "../context/CartContext";
import Product3D from "../components/Product3D";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    setProduct(null);
    API.get(`/api/products/${id}`).then((r) => {
      setProduct(r.data);
      setActiveImg(0);
      API.get(`/api/products?category=${r.data.categoryId}&limit=4`).then((rr) => {
        setRelated(rr.data.items.filter((p) => p.id !== r.data.id).slice(0, 4));
      });
    });
  }, [id]);

  if (!product) return <Loader text="Loading product" />;

  const finalPrice = product.price - (product.discount || 0);

  const handleAdd = async () => {
    await add(product.id, qty, size);
  };

  const handleBuyNow = async () => {
    const ok = await add(product.id, qty, size);
    if (ok) navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 xl:px-16">

        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-[#111111]/50">
          <a href="/" className="hover:text-[#0087ce]">Home</a>
          <span>/</span>
          <a href="/products" className="hover:text-[#0087ce]">Products</a>
          <span>/</span>
          <span className="text-[#111111]">{product.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* ── Gallery / 3D Viewer ── */}
          <div>
            <div className="relative mb-4 aspect-square overflow-hidden border-2 border-[#111111] bg-[#fffbee] shadow-[8px_8px_0_#111111]">
              {show3D && product.model3d ? (
                <Product3D modelUrl={product.model3d} />
              ) : (
                <img
                  src={product.images?.[activeImg] || "https://via.placeholder.com/600"}
                  alt={product.name}
                  className="h-full w-full object-contain p-8"
                />
              )}

              {/* Badges */}
              {product.discount > 0 && !show3D && (
                <span className="absolute left-0 top-0 border-b-2 border-r-2 border-[#111111] bg-[#efff00] px-3 py-1 text-xs font-black uppercase">
                  -{Math.round((product.discount / product.price) * 100)}%
                </span>
              )}
              {show3D && (
                <span className="absolute left-0 top-0 border-b-2 border-r-2 border-[#111111] bg-[#0087ce] px-3 py-1 text-xs font-black uppercase text-white">
                  360° View
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex flex-wrap gap-2">
              {product.images?.map((img, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveImg(i);
                    setShow3D(false);
                  }}
                  className={`h-20 w-20 border-2 bg-white transition ${
                    activeImg === i && !show3D
                      ? "border-[#0087ce] shadow-[3px_3px_0_#0087ce]"
                      : "border-[#111111] hover:shadow-[3px_3px_0_#111111]"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-contain p-1" />
                </button>
              ))}
              {product.model3d && (
                <button
                  onClick={() => setShow3D(true)}
                  className={`flex h-20 w-20 flex-col items-center justify-center gap-1 border-2 text-xs font-black uppercase transition ${
                    show3D
                      ? "border-[#0087ce] bg-[#0087ce] text-white shadow-[3px_3px_0_#0087ce]"
                      : "border-[#111111] bg-[#111111] text-[#efff00] hover:shadow-[3px_3px_0_#111111]"
                  }`}
                >
                  <span className="text-2xl leading-none">◐</span>
                  3D
                </button>
              )}
            </div>
          </div>

          {/* ── Info ── */}
          <div className="flex flex-col">
            <div className="mb-2 text-xs font-black uppercase tracking-[0.24em] text-[#0087ce]">
              {product.brand || "Bulldozed"}
            </div>
            <h1 className="text-5xl font-black uppercase leading-[0.9] tracking-[-0.04em] sm:text-6xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xl text-[#efff00] drop-shadow-[0_0_1px_#111]">
                {"★".repeat(Math.round(product.rating || 0))}
                <span className="text-gray-300">
                  {"★".repeat(5 - Math.round(product.rating || 0))}
                </span>
              </span>
              <span className="text-sm font-bold text-[#111111]/60">
                ({product.rating?.toFixed(1) || "0.0"})
              </span>
            </div>

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-3 border-b-2 border-[#111111] pb-6">
              <span className="text-4xl font-black">
                ₹{finalPrice.toLocaleString()}
              </span>
              {product.discount > 0 && (
                <>
                  <span className="text-xl font-bold text-gray-400 line-through">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <span className="border-2 border-[#111111] bg-[#efff00] px-2 py-1 text-xs font-black">
                    SAVE ₹{product.discount.toLocaleString()}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="mt-6 text-base leading-7 text-[#111111]/75">
              {product.description || "No description available."}
            </p>

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div className="mt-6">
                <label className="mb-2 block text-xs font-black uppercase tracking-[0.2em]">
                  Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`border-2 px-4 py-2 text-sm font-black uppercase transition ${
                        size === s
                          ? "border-[#111111] bg-[#0087ce] text-white shadow-[3px_3px_0_#111111]"
                          : "border-[#111111] bg-white hover:bg-[#efff00]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-6">
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.2em]">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="flex h-11 w-11 items-center justify-center border-2 border-[#111111] bg-white text-xl font-black hover:bg-[#efff00]"
                >
                  −
                </button>
                <span className="w-10 text-center text-xl font-black">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="flex h-11 w-11 items-center justify-center border-2 border-[#111111] bg-white text-xl font-black hover:bg-[#efff00]"
                >
                  +
                </button>
                <span
                  className={`ml-3 text-xs font-black uppercase tracking-widest ${
                    product.stock > 0 ? "text-[#0087ce]" : "text-red-600"
                  }`}
                >
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : "Out of stock"}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleAdd}
                disabled={product.stock === 0}
                className="flex-1 border-2 border-[#111111] bg-[#111111] px-6 py-4 text-sm font-black uppercase tracking-[0.16em] text-white shadow-[5px_5px_0_#0087ce] transition hover:-translate-y-1 disabled:opacity-40"
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 border-2 border-[#111111] bg-[#efff00] px-6 py-4 text-sm font-black uppercase tracking-[0.16em] shadow-[5px_5px_0_#111111] transition hover:-translate-y-1 disabled:opacity-40"
              >
                Buy Now →
              </button>
            </div>

            {/* Meta */}
            <div className="mt-8 grid grid-cols-2 gap-3 border-t-2 border-[#111111] pt-6 text-xs font-bold uppercase tracking-widest">
              <div>
                <div className="text-[#111111]/50">SKU</div>
                <div className="mt-1">{product.sku || "—"}</div>
              </div>
              <div>
                <div className="text-[#111111]/50">Category</div>
                <div className="mt-1">{product.categoryId?.slice(0, 8) || "—"}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-24">
            <div className="mb-9 flex items-end justify-between border-b-2 border-[#111111] pb-5">
              <div>
                <p className="mb-2 text-xs font-black uppercase tracking-[0.24em] text-[#0087ce]">
                  Keep exploring
                </p>
                <h2 className="text-5xl font-black leading-none tracking-[-0.055em] sm:text-6xl">
                  YOU MIGHT ALSO LIKE
                </h2>
              </div>
              <a
                href="/products"
                className="hidden border-b-2 border-[#111111] pb-1 text-xs font-black uppercase tracking-[0.16em] sm:block hover:text-[#0087ce]"
              >
                View all →
              </a>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}