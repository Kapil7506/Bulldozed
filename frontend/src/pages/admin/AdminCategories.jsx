import { useEffect, useState } from "react";
import API from "../../api/client";
import toast from "react-hot-toast";

export default function AdminCategories() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", slug: "", description: "" });
  const [editing, setEditing] = useState(null);

  const load = () => API.get("/api/categories").then((r) => setItems(r.data));
  useEffect(load, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, slug: form.slug || form.name.toLowerCase().replace(/\s+/g, "-"), isActive: true };
      if (editing) await API.put(`/api/categories/${editing}`, payload);
      else await API.post("/api/categories", payload);
      toast.success("Saved");
      setForm({ name: "", slug: "", description: "" }); setEditing(null); load();
    } catch (e) {
      toast.error(e.response?.data?.detail || "Failed");
    }
  };

  const del = async (id) => {
    if (!confirm("Delete?")) return;
    await API.delete(`/api/categories/${id}`);
    load();
  };

  return (
    <div>
      <h1 className="font-display text-4xl mb-6">CATEGORIES</h1>
      <form onSubmit={submit} className="bg-white p-6 mb-6 grid md:grid-cols-3 gap-4">
        <input required className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Slug (auto)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
        <button className="btn-primary">{editing ? "Update" : "Add"}</button>
      </form>

      <div className="bg-white">
        {items.map((c) => (
          <div key={c.id} className="p-4 border-b border-gray-100 flex justify-between">
            <div>
              <div className="font-semibold">{c.name}</div>
              <div className="text-sm text-gray-500">{c.slug}</div>
            </div>
            <div className="space-x-3">
              <button onClick={() => { setForm(c); setEditing(c.id); }} className="text-orange font-semibold">Edit</button>
              <button onClick={() => del(c.id)} className="text-red-600 font-semibold">Delete</button>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="p-10 text-center text-gray-400">No categories yet</div>}
      </div>
    </div>
  );
}