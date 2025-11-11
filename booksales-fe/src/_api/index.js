// _api/index.js
import axios from "axios";

// 🔗 Base URL Laravel API
const baseURL = "http://127.0.0.1:8000/api";
export const storageURL = "http://127.0.0.1:8000/storage/books";

// ✅ Buat instance axios utama
export const API = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Tambahkan interceptor untuk JWT Token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      // Tambahkan Authorization header
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Optional: Interceptor untuk respon error (contoh token expired)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("⚠️ Token invalid atau expired, silakan login ulang.");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      // Opsional: redirect manual ke login (jika mau)
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default API;
