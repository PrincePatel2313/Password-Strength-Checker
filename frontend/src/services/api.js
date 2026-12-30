import axios from "axios";

const PROD_API_URL = "https://password-strength-checker-delta-five.vercel.app";
const envApiUrl = (import.meta.env.VITE_API_URL || "").trim();
const isLocalUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(
  envApiUrl
);

const API_BASE_URL = (
  !import.meta.env.DEV && (!envApiUrl || isLocalUrl)
    ? PROD_API_URL
    : envApiUrl || "http://localhost:5000"
).replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export function getStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
}

export default api;
