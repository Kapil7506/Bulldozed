import { useEffect, useState } from "react";
import API from "../../api/client";
import toast from "react-hot-toast";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  const load = async () => {
    try {
      const r = await API.get("/api/admin/users");
      setUsers(r.data);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to load users");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggle = async (id) => {
    try {
      await API.put(`/api/admin/users/${id}/toggle`);
      toast.success("Updated");
      load();
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to update user status");
    }
  };

  return (
    <div>
      <h1 className="font-display text-4xl mb-6">USERS</h1>
      <div className="bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200">
            <tr className="text-left text-xs uppercase text-gray-500">
              <th className="p-3">Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-gray-100">
                <td className="p-3 font-semibold">{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
                <td>
                  <span
                    className={`text-xs font-bold uppercase ${
                      u.isActive ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {u.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => toggle(u.id)}
                    className="text-gray-600 font-semibold hover:underline"
                  >
                    {u.isActive ? "Deactivate" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={5} className="py-10 text-center text-gray-400">
                  No users
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
