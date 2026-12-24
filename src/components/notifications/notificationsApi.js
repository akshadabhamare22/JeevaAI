import axios from "axios";
import config from "../../config/Config";

const api = axios.create({ baseURL: config.BASE_URL, timeout: 20000 });

api.interceptors.request.use((request) => {
    let saved = {};
    try {
        saved = JSON.parse(localStorage.getItem("JeevaAI_auth") || "{}");
    } catch {
        saved = {};
    }
    const token =
        localStorage.getItem("access_token") || localStorage.getItem("token") ||
        saved.access_token || saved.token;
    if (token) request.headers.Authorization = "Bearer " + token;
    return request;
});

const one = (id) => "/notifications/" + encodeURIComponent(id);

export default {
    list: () => api.get("/notifications", { params: { limit: 50 } }),
    read: (id) => api.patch(one(id) + "/read"),
    readAll: () => api.post("/notifications/read-all"),
    clear: (id) => api.delete(one(id)),
    clearAll: () => api.delete("/notifications"),
};