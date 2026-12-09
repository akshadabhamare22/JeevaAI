import config from "../../config/Config";

const env =
    import.meta.env;

export const DEMO = {
    sessionsUrl: (
        env.VITE_DEMO_SESSION_URL ||
        config.BASE_URL + "/sessions"
    ).replace(/\/+$/, ""),

    token: env.VITE_DEMO_ACCESS_TOKEN || "",

    maxSeconds: Number(env.VITE_DEMO_MAX_SECONDS) || 120,

    callerName: "website-demo",

    callerNumber: env.VITE_DEMO_CALLER_NUMBER || "+919876243210",

    audioControlTopic: "Jeeva/audio-control",

    pollMs: 2000,
};

export const agentIdFor = (mode) => {
    let agentId = "";

    if (mode === "duplex") {
        agentId = env.VITE_DEMO_AGENT_ID_DUPLEX || "";
    } else {
        agentId = env.VITE_DEMO_AGENT_ID_PREMIUM || "";
    }

    if (!agentId) agentId = env.VITE_DEMO_AGENT_ID || "";
    if (!agentId) agentId = env.VITE_TEST_AGENT_ID || "";

    return agentId;
};

const panelToken = () => {
    let auth = {};

    try {
        const storedAuth = localStorage.getItem("JeevaAI_auth");

        if (storedAuth) {
            auth = JSON.parse(storedAuth) || {};
        }
    } catch (error) {
        console.warn("Could not read stored authentication:", error);
    }

    const accessToken =
        localStorage.getItem("access_token") ||
        localStorage.getItem("accessToken") ||
        auth.token ||
        auth.access_token ||
        "";

    return accessToken;
};

export const authHeaders = () => {
    const token = panelToken() || DEMO.token;

    const headers = {
        "Content-Type": "application/json",
        Accept: "application/json",
    };

    if (token) {
        headers.Authorization = "Bearer " + token;
    }

    return headers;
};

export const parseApiError = (error, fallback) => {
    if (!error) {
        return fallback;
    }

    if (error.code === "INSECURE") {
        return "Microphone is blocked because this page is not secure. Open the site at http://localhost:5173 or use HTTPS.";
    }

    if (
        error.name === "NotAllowedError" ||
        error.name === "NotFoundError"
    ) {
        return "Allow microphone access in your browser to talk to Jeeva.";
    }

    let responseData = null;
    let responseStatus = null;

    if (error.response) {
        responseData = error.response.data;
        responseStatus = error.response.status;
    }

    let detail = null;

    if (responseData) {
        detail = responseData.detail;

        if (!detail) {
            detail = responseData.message;
        }
    }

    if (Array.isArray(detail)) {
        return detail.map((item) => {
            if (item && item.msg) {
                return item.msg;
            }

            return "Invalid value";
        }).join("; ");
    }

    if (typeof detail === "string") {
        return detail;
    }

    if (responseStatus === 401 || responseStatus === 403) {
        return "The demo is not authorised. Check the backend authentication and demo token configuration.";
    }

    return fallback || "Something went wrong. Please try again.";
};