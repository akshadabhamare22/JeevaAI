// import axios from "axios";
// import config from "../../../../config/Config";

// /**
//  * Shared HTTP helpers for every Settings-tab API module.
//  * config.BASE_URL is expected to already include "/api/v1".
//  */

// export const getAuthToken = () => {
//     let token = localStorage.getItem("access_token");

//     if (!token) {
//         token = localStorage.getItem("token");
//     }

//     if (!token) {
//         const authData = localStorage.getItem("ravanai_auth");

//         if (authData) {
//             try {
//                 const parsed = JSON.parse(authData);

//                 token =
//                     parsed.access_token ||
//                     parsed.token ||
//                     (parsed.data && parsed.data.access_token) ||
//                     "";
//             } catch (error) {
//                 console.error("Unable to read authentication data:", error);
//             }
//         }
//     }

//     return token;
// };

// const getHeaders = () => {
//     const token = getAuthToken();

//     return {
//         Authorization: token ? "Bearer " + token : "",
//         "Content-Type": "application/json",
//     };
// };

// export const handleApiError = (error) => {
//     if (error && error.response && error.response.data) {
//         const data = error.response.data;

//         if (typeof data.detail === "string") {
//             return data.detail;
//         }

//         // FastAPI validation errors (422)
//         if (Array.isArray(data.detail)) {
//             return data.detail
//                 .map((item) => String(item.msg || "").replace(/^Value error, /, ""))
//                 .filter(Boolean)
//                 .join(", ");
//         }

//         if (typeof data.message === "string") {
//             return data.message;
//         }
//     }

//     if (error && error.response && error.response.status === 401) {
//         return "Your session has expired. Please log in again.";
//     }

//     if (error && error.response && error.response.status === 403) {
//         return "You do not have permission to do this.";
//     }

//     if (error && error.message) {
//         return error.message;
//     }

//     return "Something went wrong. Please try again.";
// };

// /**
//  * apiRequest("get", "/settings/profile")
//  * apiRequest("patch", "/settings/profile", { first_name: "A" })
//  * apiRequest("get", "/settings/activity", null, { limit: 20 })
//  *
//  * Throws an Error whose message is safe to show in a toast.
//  * The HTTP status is available on error.status.
//  */
// export const apiRequest = async(method, path, data = null, params = null) => {
//     try {
//         const response = await axios({
//             method,
//             url: config.BASE_URL + path,
//             data: data || undefined,
//             params: params || undefined,
//             headers: getHeaders(),
//         });

//         return response.data;
//     } catch (error) {
//         const wrapped = new Error(handleApiError(error));
//         wrapped.status = error && error.response ? error.response.status : 0;
//         throw wrapped;
//     }
// };

// /** Reads the login-session id ("sid") from the JWT so the UI can mark "this device". */
// export const getCurrentSessionId = () => {
//     try {
//         const token = getAuthToken();
//         if (!token) return null;

//         const payload = token.split(".")[1];
//         const json = decodeURIComponent(
//             atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
//             .split("")
//             .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
//             .join("")
//         );

//         return JSON.parse(json).sid || null;
//     } catch {
//         return null;
//     }
// };




import axios from "axios";
import config from "../../../../config/Config";

/**
 * Shared HTTP helpers for every Settings-tab API module.
 * config.BASE_URL is expected to already include "/api/v1".
 */

export const getAuthToken = () => {
    let token = localStorage.getItem("access_token");

    if (!token) {
        token = localStorage.getItem("token");
    }

    if (!token) {
        const authData = localStorage.getItem("ravanai_auth");

        if (authData) {
            try {
                const parsed = JSON.parse(authData);

                token =
                    parsed.access_token ||
                    parsed.token ||
                    (parsed.data && parsed.data.access_token) ||
                    "";
            } catch (error) {
                console.error("Unable to read authentication data:", error);
            }
        }
    }

    return token;
};

const getHeaders = () => {
    const token = getAuthToken();

    return {
        Authorization: token ? "Bearer " + token : "",
        "Content-Type": "application/json",
    };
};

export const handleApiError = (error) => {
    if (error && error.response && error.response.data) {
        const data = error.response.data;

        if (typeof data.detail === "string") {
            return data.detail;
        }

        // FastAPI validation errors (422)
        if (Array.isArray(data.detail)) {
            return data.detail
                .map((item) => String(item.msg || "").replace(/^Value error, /, ""))
                .filter(Boolean)
                .join(", ");
        }

        if (typeof data.message === "string") {
            return data.message;
        }
    }

    if (error && error.response && error.response.status === 401) {
        return "Your session has expired. Please log in again.";
    }

    if (error && error.response && error.response.status === 403) {
        return "You do not have permission to do this.";
    }

    if (error && error.message) {
        return error.message;
    }

    return "Something went wrong. Please try again.";
};

/**
 * apiRequest("get", "/settings/profile")
 * apiRequest("patch", "/settings/profile", { first_name: "A" })
 * apiRequest("get", "/settings/activity", null, { limit: 20 })
 *
 * Throws an Error whose message is safe to show in a toast.
 * The HTTP status is available on error.status.
 */
export const apiRequest = async(method, path, data = null, params = null) => {
    try {
        const response = await axios({
            method,
            url: config.BASE_URL + path,
            data: data || undefined,
            params: params || undefined,
            headers: getHeaders(),
        });

        return response.data;
    } catch (error) {
        const wrapped = new Error(handleApiError(error));
        wrapped.status = error && error.response ? error.response.status : 0;
        throw wrapped;
    }
};

/** Reads the login-session id ("sid") from the JWT so the UI can mark "this device". */
export const getCurrentSessionId = () => {
    try {
        const token = getAuthToken();
        if (!token) return null;

        const payload = token.split(".")[1];
        const json = decodeURIComponent(
            atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
            .split("")
            .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
            .join("")
        );

        return JSON.parse(json).sid || null;
    } catch {
        return null;
    }
};