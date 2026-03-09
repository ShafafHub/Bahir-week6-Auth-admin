// src/context/AuthContext.jsx
import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (token) setUser({ email: "admin@test.com", token });
    setLoading(false);
  }, []);

  const login = (email, password) => {
    if (email === "bahir@week6.com" && password === "123456") {
      localStorage.setItem("admin_token", "secure-token");
      setUser({ email, token: "secure-token" });
      return { success: true };
    }
    return { success: false };
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
