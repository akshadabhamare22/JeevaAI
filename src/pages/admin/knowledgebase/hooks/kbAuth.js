// ============================================================
// Knowledge Base - auth helper
// ============================================================

// Get logged-in user's Bearer token
export function getKbToken() {
    try {
        const direct =
            localStorage.getItem("access_token") ||
            localStorage.getItem("accessToken");

        if (direct) {
            return direct.trim();
        }

        const auth = JSON.parse(
            localStorage.getItem("JeevaAI_auth") || "{}"
        );

        let token = "";

        if (auth && auth.token) {
            token = auth.token;
        } else if (auth && auth.access_token) {
            token = auth.access_token;
        }

        return String(token).trim();
    } catch (error) {
        return "";
    }
}

// Returns Authorization header
export function kbAuthHeaders() {
    const token = getKbToken();

    if (token) {
        return {
            Authorization: `Bearer ${token}`,
        };
    }

    return {};
}

// Get organization (client) ID
export function getKbClientId() {
    try {
        const user = JSON.parse(
            localStorage.getItem("JeevaAI_user") || "{}"
        );

        if (user && user.client_id) {
            return user.client_id;
        }

        return null;
    } catch (error) {
        return null;
    }
}