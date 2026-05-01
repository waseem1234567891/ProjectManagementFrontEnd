import { createContext, useContext, useState, useEffect } from "react";
import UserService from "../services/UserService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  // ======================
  // INITIAL LOAD
  // ======================
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(savedUser);
    }
  }, []);

  // ======================
  // SYNC WITH STORAGE (token refresh, multi-tab)
  // ======================
  useEffect(() => {
    const handleStorageChange = () => {
      const newToken = localStorage.getItem("token");
      const newUser = JSON.parse(localStorage.getItem("user"));

      setToken(newToken);
      setUser(newUser);
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // ======================
  // LOGIN
  // ======================
  const login = async (email, password) => {
    const res = await UserService.loginUser({ email, password });

    // 🔥 Validate response
    if (!res?.token || !res?.refreshToken) {
      throw new Error("Invalid login response from server");
    }

    localStorage.setItem("token", res.token);
    localStorage.setItem("refreshToken", res.refreshToken);
    localStorage.setItem(
      "user",
      JSON.stringify({ userId: res.userId, role: res.role })
    );

    setToken(res.token);
    setUser({ userId: res.userId, role: res.role });
  };

  // ======================
  // LOGOUT
  // ======================
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken"); // ✅ IMPORTANT FIX
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);

    window.location.href = "/"; // ✅ force redirect
  };

  // ======================
  // AUTH STATE
  // ======================
  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider
      value={{ token, user, isAuthenticated, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ======================
// HOOK
// ======================
export const useAuth = () => useContext(AuthContext);