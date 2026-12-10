import axios from "axios";
import config from "../../../config/Config";

const api = axios.create({
    baseURL: config.BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// --------------------------------------------------
// AUTH TOKEN
// --------------------------------------------------

api.interceptors.request.use(
    (request) => {
        let token =
            localStorage.getItem("access_token") ||
            localStorage.getItem("token");

        if (!token) {
            try {
                const authData = JSON.parse(
                    localStorage.getItem("JeevaAI_auth") || "{}"
                );

                token =
                    authData.access_token ||
                    authData.token ||
                    authData.accessToken;
            } catch (error) {
                console.error("Unable to read authentication data:", error);
            }
        }

        if (token) {
            request.headers.Authorization = `Bearer ${token}`;
        }

        return request;
    },
    (error) => Promise.reject(error)
);

// --------------------------------------------------
// ERROR HANDLER
// --------------------------------------------------

export const getCallsApiError = (error) => {
    var response = error && error.response;
    var data = response && response.data;
    var detail = data && data.detail;

    if (typeof detail === "string") {
        return detail;
    }

    if (Array.isArray(detail)) {
        return detail
            .map(function(item) {
                return (item && item.msg) || "Validation error";
            })
            .join(", ");
    }

    return (
        (data && data.message) ||
        (error && error.message) ||
        "Something went wrong. Please try again."
    );
};

// --------------------------------------------------
// RECORDING URL RESOLVER
// <audio src> axios vapart nahi, mhanun relative URL
// browser page chya origin (localhost:5173) var jodto.
// Ha helper relative URL la backend (BASE_URL) cha origin deto.
// --------------------------------------------------

export const resolveRecordingUrl = (url) => {
    if (!url) return null;

    // already absolute / protocol-relative / blob / data
    if (/^(https?:)?\/\//i.test(url) || /^(blob|data):/i.test(url)) {
        return url;
    }

    try {
        // Backend server-absolute path deto (jase "/api/v1/recordings/...").
        // Live la browser to page chya origin var jodto, mhanun fakt origin vapar,
        // BASE_URL cha path (/api) jodu naka, nahitar /api/api hoto.
        const origin = new URL(config.BASE_URL, window.location.origin).origin;
        const path = url.startsWith("/") ? url : `/${url}`;

        return `${origin}${path}`;
    } catch (error) {
        return url;
    }
};

// --------------------------------------------------
// CALLS API
// --------------------------------------------------

const callsApi = {
    // GET ALL CALLS
    getAll: async(params = {}) => {
        const response = await api.get("/calls", { params });
        return response.data;
    },

    // GET AGENTS FOR FILTER
    getAgents: async(params = {}) => {
        const response = await api.get("/agents", { params });
        return response.data;
    },

    // GET CALL DETAILS
    getById: async(callId) => {
        const response = await api.get(
            `/calls/${encodeURIComponent(callId)}`
        );

        return response.data;
    },

    // DOWNLOAD TRANSCRIPT
    downloadTranscript: async(callId, format = "txt") => {
        const response = await api.get(
            `/calls/${encodeURIComponent(callId)}/transcript`, {
                params: { format },
                responseType: "blob",
            }
        );

        return response.data;
    },

    // EXPORT CSV
    exportCsv: async(params = {}) => {
        const response = await api.get("/calls/export", {
            params,
            responseType: "blob",
        });

        return response.data;
    },

    // ANALYZE CALL
    analyze: async(callId) => {
        const response = await api.post(
            `/calls/${encodeURIComponent(callId)}/analyze`
        );

        return response.data;
    },
};

export default callsApi;