import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/client";
import ProductCard from "../components/ProductCard";
import { SkeletonCard } from "../components/Loader";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({
    search: params.get("search") || "",
    category: params.get("category") || "",
    minPrice: "",
    maxPrice: "",
    sort: "newest",
  });

  useEffect(() => {
    API.get("/api/categories").then((r) => setCategories(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const query = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => v && query.append(k, v));
    API.get(`/api/products?${query}`)
      .then((r) => {
        setProducts(r.data.items);
        setTotal(r.data.total);
      })
      .finally(() => setLoading(false));
  }, [filters]);

  const updateFilter = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  const clearFilters = () =>
    setFilters({ search: "", category: "", minPrice: "", maxPrice: "", sort: "newest" });

  // Reusable Tailwind classes for visible borders & generous spacing
  const inputStyles =
    "input w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10 transition";

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8" style={{ paddingTop: "7rem", paddingBottom: "4rem" }}>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-gray-200 pb-6 mb-10 gap-4">
        <div>
          <h1 className="font-display text-5xl tracking-tight mb-2">SHOP ALL</h1>
          <p className="text-gray-500 text-sm">Browse the complete catalog</p>
        </div>
        <div className="text-sm font-medium text-gray-600 bg-gray-100 px-4 py-2 rounded-full self-start sm:self-auto">
          Showing <span className="font-bold text-gray-900">{total}</span> products
        </div>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-10 items-start">
        {/* Filters Sidebar Card */}
        <aside className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6 shadow-sm lg:sticky lg:top-28">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h2 className="font-display text-xl tracking-wide">FILTERS</h2>
            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-gray-500 hover:text-black underline transition"
            >
              Reset all
            </button>
          </div>

          {/* Search */}
          <div className="space-y-1.5">
            <label className="label block text-xs font-semibold uppercase tracking-wider text-gray-600">
              Search
            </label>
            <input
              type="text"
              className={inputStyles}
              placeholder="Search products…"
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
            />
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label className="label block text-xs font-semibold uppercase tracking-wider text-gray-600">
              Category
            </label>
            <select
              className={inputStyles}
              value={filters.category}
              onChange={(e) => updateFilter("category", e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="space-y-1.5">
            <label className="label block text-xs font-semibold uppercase tracking-wider text-gray-600">
              Price Range
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                className={inputStyles}
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => updateFilter("minPrice", e.target.value)}
              />
              <input
                type="number"
                className={inputStyles}
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => updateFilter("maxPrice", e.target.value)}
              />
            </div>
          </div>

          {/* Sort By */}
          <div className="space-y-1.5">
            <label className="label block text-xs font-semibold uppercase tracking-wider text-gray-600">
              Sort By
            </label>
            <select
              className={inputStyles}
              value={filters.sort}
              onChange={(e) => updateFilter("sort", e.target.value)}
            >
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="popularity">Popularity</option>
            </select>
          </div>

          {/* Clear Filters Button */}
          <div className="pt-2">
            <button
              onClick={clearFilters}
              className="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition"
            >
              Clear Filters
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-gray-50 border border-dashed border-gray-300 rounded-2xl text-center py-20 px-6">
              <p className="font-display text-2xl text-gray-800 mb-2">NO PRODUCTS FOUND</p>
              <p className="text-gray-500 text-sm mb-6">
                Try adjusting your search or clearing active filters.
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-2.5 bg-black text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
