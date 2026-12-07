import { createContext, useContext, useState, useEffect } from "react";
import API from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("bz_user");
    const token = localStorage.getItem("bz_token");
    if (stored && token && token !== "undefined") {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = (tokenOrData, userData) => {
    // Handles both a string token OR an object like { access_token, user }
    const actualToken =
      typeof tokenOrData === "string"
        ? tokenOrData
        : tokenOrData?.access_token || tokenOrData?.token;

    const actualUser = userData || tokenOrData?.user;

    if (actualToken && actualToken !== "undefined") {
      localStorage.setItem("bz_token", actualToken);
    } else {
      console.error("Login received an invalid token:", tokenOrData);
    }

    if (actualUser) {
      localStorage.setItem("bz_user", JSON.stringify(actualUser));
      setUser(actualUser);
    }
  };

  const logout = () => {
    localStorage.removeItem("bz_token");
    localStorage.removeItem("bz_user");
    setUser(null);
  };

  const isAdmin = () => user?.role === "admin";

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
