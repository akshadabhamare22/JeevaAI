// import axios from "axios";
// import config from "../../../config/Config";

// const api = axios.create({ baseURL: config.BASE_URL, timeout: 30000 });

// api.interceptors.request.use((request) => {
//   let saved = {};
//   try {
//     saved = JSON.parse(localStorage.getItem("JeevaAI_auth") || "{}");
//   } catch {
//     saved = {};
//   }
//   const token =
//     localStorage.getItem("access_token") || localStorage.getItem("token") ||
//     saved.access_token || saved.token;
//   if (token) request.headers.Authorization = "Bearer " + token;
//   return request;
// });

// const URL = "/integrations/whatsapp";

// export default {
//   get: () => api.get(URL),
//   save: (payload) => api.put(URL, payload),
//   disconnect: () => api.delete(URL),
//   test: (recipient) => api.post(URL + "/test", { recipient }),
//   history: () => api.get(URL + "/deliveries"),
// };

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
    const token =
        localStorage.getItem("access_token") || localStorage.getItem("token") ||
        saved.access_token || saved.token;
    if (token) request.headers.Authorization = "Bearer " + token;
    return request;
});

const URL = "/integrations/whatsapp";

export default {
    get: () => api.get(URL),
    save: (payload) => api.put(URL, payload),
    disconnect: () => api.delete(URL),
    test: (recipient) => api.post(URL + "/test", { recipient }),
    history: (params) => api.get(URL + "/deliveries", { params }),
};