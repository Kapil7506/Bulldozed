import { useEffect, useState } from "react";
import API from "../../api/client";
import toast from "react-hot-toast";

const empty = {
  name: "",
  description: "",
  price: 0,
  discount: 0,
  brand: "",
  stock: 0,
  sku: "",
  images: [],
  sizes: [],
  status: "active",
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = () => {
    API.get("/api/products?limit=100").then((r) => setProducts(r.data.items));
  };

  useEffect(() => {
    load();
  }, []);

  // Upload image file from system to FastAPI
  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    try {
      const res = await API.post("/api/products/upload", formData);
      setForm((prev) => ({ ...prev, images: [res.data.url] }));
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        discount: Number(form.discount),
        stock: Number(form.stock),
      };
      if (editing) {
        await API.put(`/api/products/${editing}`, payload);
        toast.success("Product updated");
      } else {
        await API.post("/api/products", payload);
        toast.success("Product created");
      }
      setForm(empty);
      setEditing(null);
      setShowForm(false);
      load();
    } catch (err) {
      const detail = err.response?.data?.detail;
      const message = Array.isArray(detail)
        ? detail.map((d) => `${d.loc?.[d.loc.length - 1] || "Field"}: ${d.msg}`).join(", ")
        : typeof detail === "string"
        ? detail
        : "Failed to save product";
      toast.error(message);
    }
  };

  const del = async (id) => {
    if (!confirm("Delete this product?")) return;
    await API.delete(`/api/products/${id}`);
    toast.success("Deleted");
    load();
  };

  const edit = (p) => {
    setForm({ ...empty, ...p });
    setEditing(p.id);
    setShowForm(true);
  };

  // Consistent bordered input styles with comfortable internal padding
  const inputStyles =
    "input w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10 transition";

  const labelStyles =
    "label block text-xs font-semibold uppercase tracking-wider text-gray-600";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-5">
        <h1 className="font-display text-4xl tracking-tight">PRODUCTS</h1>
        <button
          onClick={() => {
            setForm(empty);
            setEditing(null);
            setShowForm(true);
          }}
          className="btn-primary px-5 py-2.5 rounded-lg"
        >
          + Add Product
        </button>
      </div>

      {/* Add / Edit Product Form */}
      {showForm && (
        <form
          onSubmit={submit}
          className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6"
        >
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <h2 className="font-display text-2xl">
              {editing ? "EDIT PRODUCT" : "NEW PRODUCT"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-sm text-gray-500 hover:text-black"
            >
              ✕ Close
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className={labelStyles}>Name</label>
              <input
                required
                className={inputStyles}
                placeholder="Product name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelStyles}>Brand</label>
              <input
                className={inputStyles}
                placeholder="Brand name"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelStyles}>SKU</label>
              <input
                className={inputStyles}
                placeholder="e.g. SKU-1001"
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelStyles}>Price (₹)</label>
              <input
                type="number"
                required
                className={inputStyles}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelStyles}>Discount (%)</label>
              <input
                type="number"
                className={inputStyles}
                value={form.discount}
                onChange={(e) => setForm({ ...form, discount: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelStyles}>Stock</label>
              <input
                type="number"
                className={inputStyles}
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </div>

            {/* System Image Picker + Preview */}
            <div className="space-y-1.5 md:col-span-2">
              <label className={labelStyles}>Product Image</label>
              <div className="flex items-center gap-4">
                <label className="flex-1 cursor-pointer flex items-center justify-center px-4 py-2.5 border border-dashed border-gray-400 rounded-lg text-sm text-gray-700 hover:border-black hover:bg-gray-50 transition">
                  <span>
                    {uploading
                      ? "Uploading…"
                      : form.images?.[0]
                      ? "Change image"
                      : "Choose image from system"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploading}
                    onChange={handleImageUpload}
                  />
                </label>

                {form.images?.[0] && (
                  <img
                    src={form.images[0]}
                    alt="Preview"
                    className="w-11 h-11 rounded-lg object-cover border border-gray-300 shrink-0"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className={labelStyles}>Description</label>
            <textarea
              rows={3}
              className={inputStyles}
              placeholder="Product description..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="btn-primary px-6 py-2.5 rounded-lg"
            >
              {editing ? "Update Product" : "Save Product"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
