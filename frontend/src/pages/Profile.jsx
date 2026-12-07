import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom'; // Optional: if using React Router

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate(); // Optional

  const handleLogout = () => {
    logout();
    navigate('/login'); // Optional: redirects after logout
  };

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-18" style={{ paddingTop: '9rem', paddingBottom: '3rem' }}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-5xl">PROFILE</h1>
        <button 
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white font-semibold rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

      <div className="card p-8">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 rounded-full bg-orange flex items-center justify-center text-white font-display text-4xl">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <div className="font-display text-3xl">{user?.name}</div>
            <div className="text-gray-500">{user?.role}</div>
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <div>
            <label className="label">Email</label>
            <div className="font-semibold">{user?.email}</div>
          </div>
          <div>
            <label className="label">Phone</label>
            <div className="font-semibold">{user?.phone}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
