import axios from "axios";
import { jwtDecode } from "jwt-decode"; 

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8585";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

const refreshApi = axios.create({
  baseURL: BASE_URL,
});

const PUBLIC_ROUTES = [
  "/auth/login",
  "/auth/register",
  "/auth/reset-password",
  "/auth/reset-password-email",
  "/auth/refresh",
];

// ================= GLOBAL REFRESH CONTROL =================
let refreshPromise = null;

// ================= TOKEN HELPERS =================
const isTokenExpired = (token) => {
  try {
    const { exp } = jwtDecode(token);
    return Date.now() >= exp * 1000;
  } catch {
    return true;
  }
};

const getAccessToken = () => localStorage.getItem("token");
const getRefreshToken = () => localStorage.getItem("refreshToken");

// ================= REFRESH FUNCTION =================
const refreshTokenRequest = async () => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new Error("No refresh token");

  const res = await refreshApi.post("/auth/refresh", {
    refreshToken,
  });

  const newToken = res.data?.token;
  const newRefreshToken = res.data?.refreshToken;

  if (!newToken) throw new Error("No token returned");

  localStorage.setItem("token", newToken);
  if (newRefreshToken) {
    localStorage.setItem("refreshToken", newRefreshToken);
  }

  return newToken;
};

// ================= SINGLE REFRESH HANDLER =================
const getValidToken = async () => {
  let token = getAccessToken();

  if (!token || isTokenExpired(token)) {
    if (!refreshPromise) {
      refreshPromise = refreshTokenRequest()
        .catch((err) => {
          handleLogout();
          throw err;
        })
        .finally(() => {
          refreshPromise = null;
        });
    }

    token = await refreshPromise;
  }

  return token;
};

// ================= REQUEST INTERCEPTOR =================
api.interceptors.request.use(async (config) => {
  const url = config.url || "";
  const isPublic = PUBLIC_ROUTES.some((route) =>
    url.startsWith(route)
  );

  if (isPublic) return config;

  try {
    const token = await getValidToken();

    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  } catch (err) {
    return Promise.reject(err);
  }

  return config;
});

// ================= RESPONSE INTERCEPTOR =================
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    if (!error.response) return Promise.reject(error);

    const { status } = error.response;

    // ❌ never retry refresh endpoint
    if (originalRequest?.url?.includes("/auth/refresh")) {
      handleLogout();
      return Promise.reject(error);
    }

    if (status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // 🔥 reuse SAME refreshPromise (no duplicate calls)
      if (!refreshPromise) {
        refreshPromise = refreshTokenRequest()
          .catch((err) => {
            handleLogout();
            throw err;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      return api(originalRequest);

    } catch (err) {
      return Promise.reject(err);
    }
  }
);

// ================= LOGOUT =================
export const handleLogout = () => {
  localStorage.clear();

  if (window.location.pathname !== "/") {
    window.dispatchEvent(new Event("logout"));
    window.location.href = "/";
  }
};

export const logout = () => handleLogout();

export const isAuthenticated = () => !!getAccessToken();

export default api;