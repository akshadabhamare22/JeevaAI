import axios from "axios";
import config from "../../../config/Config";

const api = axios.create({ baseURL: config.BASE_URL, timeout: 30000 });

api.interceptors.request.use((request) => {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem("JeevaAI_auth") || "{}");
  } catch {
    saved = {};
  }
  const token = localStorage.getItem("access_token") || localStorage.getItem("token") || saved.access_token || saved.token;
  if (token) request.headers.Authorization = "Bearer " + token;
  return request;
});

export const errorText = (e) => {
  const data = e.response?.data;
  const detail = data?.error?.message || data?.detail;
  if (Array.isArray(detail)) return detail.map((d) => d.msg).join(", ");
  return detail?.message || detail || e.message;
};

export const isSuperadmin = () => {
  try {
    const auth = JSON.parse(localStorage.getItem("JeevaAI_auth") || "{}");
    return String(auth.role || auth.user?.role).toLowerCase().replace(/[^a-z]/g, "") === "superadmin";
  } catch {
    return false;
  }
};

export default api;
