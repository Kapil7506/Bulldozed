import { createContext, useContext, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import API from "../api/client";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    if (!user) return setItems([]);
    setLoading(true);
    try {
      const { data } = await API.get("/api/cart");
      setItems(data.items || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const add = async (productId, quantity = 1, size = null, color = null) => {
    if (!user) {
      toast.error("Please log in to add to cart");
      return false;
    }
    try {
      const { data } = await API.post("/api/cart", { productId, quantity, size, color });
      setItems(data.items);
      toast.success("Added to cart");
      return true;
    } catch (e) {
      toast.error(e.response?.data?.detail || "Failed to add");
      return false;
    }
  };

  const update = async (productId, quantity) => {
    try {
      const { data } = await API.put(`/api/cart/${productId}`, { quantity });
      setItems(data.items);
    } catch {
      toast.error("Update failed");
    }
  };

  const remove = async (productId) => {
    try {
      const { data } = await API.delete(`/api/cart/${productId}`);
      setItems(data.items);
      toast.success("Removed");
    } catch {
      toast.error("Remove failed");
    }
  };

  const clear = async () => {
    for (const item of items) {
      await API.delete(`/api/cart/${item.productId}`).catch(() => {});
    }
    setItems([]);
  };

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, loading, add, update, remove, clear, subtotal, count, reload: load }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);