// import axios from "axios";
// import config from "../config/Config";

// // ============================================================
// // AUTH SESSION  -  automatic logout when the backend session expires
// //
// // This file must be imported FIRST in main.jsx (before App), because it
// // patches axios / fetch BEFORE the API files create their axios clients.
// //
// // What it does
// //   1. Token expired (JWT "exp")  -> logout (on app start, every 20s, on tab focus)
// //   2. Any API call answers 401   -> checks GET /auth/me; if that is 401 too -> logout
// //   3. Another tab logs out       -> this tab goes to /login as well
// // ============================================================

// const AUTH_STORAGE_KEYS = [
//   "ravanai_auth",
//   "access_token",
//   "accessToken",
//   "refresh_token",
//   "ravanai_user", "token_expires_at", ];

// const FLASH_KEY = "ravanai_session_expired";
// export const SESSION_EXPIRED_MESSAGE =
//   "Your session has expired. Please log in again.";

// const AUTH_PAGES = ["/login", "/register"];
// // 401 from these endpoints means "wrong credentials", not "session expired"
// const AUTH_URL_PATTERN = /\/auth\/(login|register|forgot|reset|verify|refresh)/i;

// const nativeFetch = window.fetch.bind(window);

// // ------------------------------------------------------------
// // token helpers
// // ------------------------------------------------------------
// export const getStoredToken = () => {
//   const direct =
//     localStorage.getItem("access_token") || localStorage.getItem("accessToken");
//   if (direct) return direct.trim();

//   try {
//     const auth = JSON.parse(localStorage.getItem("ravanai_auth") || "{}");
//     return String(auth.token || auth.access_token || "").trim();
//   } catch {
//     return "";
//   }
// };

// const decodeJwtPayload = (token) => {
//   try {
//     const part = String(token || "").split(".")[1];
//     if (!part) return null;
//     const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
//     const json = decodeURIComponent(
//       atob(base64)
//         .split("")
//         .map((char) => "%" + ("00" + char.charCodeAt(0).toString(16)).slice(-2))
//         .join("")
//     );
//     return JSON.parse(json);
//   } catch {
//     return null;
//   }
// };

// // ------------------------------------------------------------
// // token expiry
// //   1) JWT "exp"  = the backend's real expiry
// //      (backend: ACCESS_TOKEN_EXPIRE_MINUTES, e.g. 200 minutes after login)
// //   2) "token_expires_at" saved at login from the login response
// //      (expires_in) - only if the backend token is not a JWT
// // The frontend never decides the time by itself.
// // ------------------------------------------------------------


// export const getTokenExpiryMs = (token) => {
//   const payload = decodeJwtPayload(token);
//   if (payload && typeof payload.exp === "number") return payload.exp * 1000;

//   const stored = Number(localStorage.getItem("token_expires_at"));
//   return Number.isFinite(stored) && stored > 0 ? stored : null;
// };

// // true when the access token's time is over
// export const isAccessTokenExpired = (token, skewSeconds = 0) => {
//   const expiresAt = getTokenExpiryMs(token);
//   if (!expiresAt) return false;
//   return expiresAt <= Date.now() + skewSeconds * 1000;
// };

// // Call right after login with the login response (res.data)
// export const saveSessionExpiry = (loginData = {}) => {
//   // a JWT already carries its own expiry
//   const jwtPayload = decodeJwtPayload(loginData.access_token);
//   if (jwtPayload && typeof jwtPayload.exp === "number") {
//     localStorage.removeItem("token_expires_at");
//     return;
//   }

//   let expiresAt = null;
//   const seconds = Number(loginData.expires_in);
//   const minutes = Number(loginData.expires_in_minutes ?? loginData.expire_minutes);
//   const absolute = loginData.expires_at ? new Date(loginData.expires_at).getTime() : NaN;

//   if (Number.isFinite(seconds) && seconds > 0) expiresAt = Date.now() + seconds * 1000;
//   else if (Number.isFinite(minutes) && minutes > 0) expiresAt = Date.now() + minutes * 60000;
//     else if (Number.isFinite(absolute) && absolute > 0) expiresAt = absolute;

//   // The backend sent no expiry: do not guess. A 401 from the API still logs out.
//   if (!expiresAt) {
//     localStorage.removeItem("token_expires_at");
//     return;
//   }

//   localStorage.setItem("token_expires_at", String(expiresAt));
// };

// // ------------------------------------------------------------
// // logout
// // ------------------------------------------------------------
// export const clearAuthentication = () => {
//   AUTH_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
// };

// export const markSessionExpired = (message = SESSION_EXPIRED_MESSAGE) => {
//   try {
//     sessionStorage.setItem(FLASH_KEY, message);
//   } catch {
//     /* storage not available */
//   }
// };

// // Login page: show "session expired" message once
// export const getSessionExpiredMessage = () => {
//   try {
//     return sessionStorage.getItem(FLASH_KEY) || "";
//   } catch {
//     return "";
//   }
// };

// export const clearSessionExpiredMessage = () => {
//   try {
//     sessionStorage.removeItem(FLASH_KEY);
//   } catch {
//     /* ignore */
//   }
// };

// // ------------------------------------------------------------
// // WHY was the user logged out?  (printed in the console and kept in
// // sessionStorage "ravanai_last_logout_reason" so it can be read after the redirect)
// // ------------------------------------------------------------
// const LOGOUT_REASON_KEY = "ravanai_last_logout_reason";

// const describeToken = (token) => {
//   const payload = decodeJwtPayload(token);
//   if (!payload) return "token is not a JWT";
//   const fmt = (sec) => (typeof sec === "number" ? new Date(sec * 1000).toLocaleString() : "-");
//   const lifetime =
//     typeof payload.exp === "number" && typeof payload.iat === "number"
//       ? `${Math.round((payload.exp - payload.iat) / 60)} min`
//       : "unknown";
//   return `issued ${fmt(payload.iat)}, expires ${fmt(payload.exp)}, token lifetime ${lifetime}, now ${new Date().toLocaleString()}`;
// };

// export const recordLogoutReason = (reason) => {
//   console.warn(`[auth] Logged out: ${reason}`);
//   try {
//     sessionStorage.setItem(LOGOUT_REASON_KEY, `${new Date().toLocaleString()} - ${reason}`);
//   } catch {
//     /* ignore */
//   }
// };

// const onAuthPage = () =>
//   AUTH_PAGES.some((page) => window.location.pathname.startsWith(page));

// let loggingOut = false;

// export const forceLogout = (message = SESSION_EXPIRED_MESSAGE, reason = "unknown") => {
//   if (loggingOut) return;
//   loggingOut = true;

//   recordLogoutReason(`${reason} | ${describeToken(getStoredToken())}`);
//   clearAuthentication();
//   markSessionExpired(message);

//   if (onAuthPage()) {
//     loggingOut = false;
//     return;
//   }

//   window.location.replace("/login");
// };

// // ------------------------------------------------------------
// // exact-time logout: fires at the moment the access token expires
// // ------------------------------------------------------------
// let expiryTimer = null;
// const MAX_TIMEOUT_MS = 2147483647; // setTimeout limit (~24 days)

// export const startSessionTimer = (rescheduled = false) => {
//   if (expiryTimer) {
//     clearTimeout(expiryTimer);
//     expiryTimer = null;
//   }

//   const expiresAt = getTokenExpiryMs(getStoredToken());
//   if (!expiresAt) return;

//     const delay = expiresAt - Date.now();
//   if (delay <= 0) {
//     forceLogout(SESSION_EXPIRED_MESSAGE, "access token time is over (expiry timer)");
//     return;
//   }

//   if (!rescheduled) {
//     console.info(
//       `[auth] Session will end at ${new Date(expiresAt).toLocaleString()} (in ${(delay / 60000).toFixed(1)} min)`
//     );
//   }

//   expiryTimer = setTimeout(() => {
//     expiryTimer = null;
//     startSessionTimer(true); // logs out now, or re-schedules if the delay was clamped
//   }, Math.min(delay, MAX_TIMEOUT_MS));
// };

// // ------------------------------------------------------------
// // 401 handling
// // ------------------------------------------------------------
// let confirming = null;

// // Asks the backend if the stored token is still valid (same call Login uses).
// // Resolves with the HTTP status of GET /auth/me (or null on a network error).
// const confirmSessionExpired = () => {
//   if (confirming) return confirming;

//   const token = getStoredToken();
//   if (!token) return Promise.resolve(null);

//   confirming = nativeFetch(`${config.BASE_URL}/auth/me`, {
//     headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
//   })
//     .then((response) => response.status)
//     .catch(() => null) // network problem -> do not log the user out
//     .finally(() => {
//       confirming = null;
//     });

//   return confirming;
// };

// const handleUnauthorized = async (url = "") => {
//   if (loggingOut || onAuthPage()) return;
//   if (AUTH_URL_PATTERN.test(String(url))) return;

//   const token = getStoredToken();
//   if (!token && !localStorage.getItem("ravanai_auth")) return;

//     if (isAccessTokenExpired(token)) {
//     forceLogout(SESSION_EXPIRED_MESSAGE, `API ${url} returned 401 and the access token time was over`);
//     return;
//   }

//   const meStatus = await confirmSessionExpired();
//   if (meStatus === 401) {
//     forceLogout(
//       SESSION_EXPIRED_MESSAGE,
//       `API ${url} returned 401 and GET /auth/me also returned 401 (the backend rejected the token / session)`
//     );
//   }
// };

// const onResponseError = (error) => {
//   if (error?.response?.status === 401) {
//     handleUnauthorized(error.config?.url || "");
//   }
//   return Promise.reject(error);
// };

// // ------------------------------------------------------------
// // install (runs once, when this file is imported)
// // ------------------------------------------------------------
// const install = () => {
//   if (window.__ravanaiAuthSessionInstalled) return;
//   window.__ravanaiAuthSessionInstalled = true;

//   // 1) default axios + every axios.create() client made after this point
//   axios.interceptors.response.use((response) => response, onResponseError);

//   const originalCreate = axios.create.bind(axios);
//   axios.create = (...args) => {
//     const instance = originalCreate(...args);
//     instance.interceptors.response.use((response) => response, onResponseError);
//     return instance;
//   };

//   // 2) fetch() calls to our backend
//   window.fetch = async (...args) => {
//     const response = await nativeFetch(...args);

//     if (response.status === 401) {
//       const first = args[0];
//       const url = typeof first === "string" ? first : first?.url || "";
//       if (url.startsWith(config.BASE_URL)) handleUnauthorized(url);
//     }

//     return response;
//   };

//   // 3) JWT "exp" watcher: app start, every 20s, and when the tab is used again
//   const checkExpiry = () => {
//     const token = getStoredToken();
//     if (token && isAccessTokenExpired(token)) {
//       forceLogout(SESSION_EXPIRED_MESSAGE, "access token time is over (periodic check)");
//     }
//   };

//     checkExpiry();
//   startSessionTimer(); // exact moment of expiry
//   setInterval(checkExpiry, 20000); // safety net (e.g. laptop was asleep)
//   window.addEventListener("focus", checkExpiry);
//   document.addEventListener("visibilitychange", () => {
//     if (document.visibilityState === "visible") checkExpiry();
//   });

//   // 4) logged out in another tab -> this tab goes to login too
//   window.addEventListener("storage", (event) => {
//     if (event.key === "ravanai_auth" && !event.newValue && !onAuthPage()) {
//       window.location.replace("/login");
//     }
//   });
// };

// install();


// import axios from "axios";
// import config from "../config/Config";

// // ============================================================
// // AUTH SESSION  -  automatic logout when the backend session expires
// //
// // This file must be imported FIRST in main.jsx (before App), because it
// // patches axios / fetch BEFORE the API files create their axios clients.
// //
// // What it does
// //   1. Token expired (JWT "exp")  -> logout (on app start, every 20s, on tab focus)
// //   2. Any API call answers 401   -> checks GET /auth/me; if that is 401 too -> logout
// //   3. Another tab logs out       -> this tab goes to /login as well
// // ============================================================

// const AUTH_STORAGE_KEYS = [
//     "JeevaAI_auth",
//     "ravanai_auth", // old name (cleaned up for old sessions)
//     "access_token",
//     "accessToken",
//     "refresh_token",
//     "JeevaAI_user",
//     "ravanai_user", // old name
//     "token_expires_at",
// ];

// const FLASH_KEY = "JeevaAI_session_expired";
// export const SESSION_EXPIRED_MESSAGE =
//     "Your session has expired. Please log in again.";

// const AUTH_PAGES = ["/login", "/register"];
// // 401 from these endpoints means "wrong credentials", not "session expired"
// const AUTH_URL_PATTERN = /\/auth\/(login|register|forgot|reset|verify|refresh)/i;

// const nativeFetch = window.fetch.bind(window);

// // ------------------------------------------------------------
// // token helpers
// // ------------------------------------------------------------
// export const getStoredToken = () => {
//     const direct =
//         localStorage.getItem("access_token") || localStorage.getItem("accessToken");
//     if (direct) return direct.trim();

//     try {
//         const auth = JSON.parse(localStorage.getItem("JeevaAI_auth") || "{}");
//         return String(auth.token || auth.access_token || "").trim();
//     } catch {
//         return "";
//     }
// };

// const decodeJwtPayload = (token) => {
//     try {
//         const part = String(token || "").split(".")[1];
//         if (!part) return null;
//         const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
//         const json = decodeURIComponent(
//             atob(base64)
//             .split("")
//             .map((char) => "%" + ("00" + char.charCodeAt(0).toString(16)).slice(-2))
//             .join("")
//         );
//         return JSON.parse(json);
//     } catch {
//         return null;
//     }
// };

// // ------------------------------------------------------------
// // token expiry
// //   1) JWT "exp"  = the backend's real expiry
// //      (backend: ACCESS_TOKEN_EXPIRE_MINUTES, e.g. 200 minutes after login)
// //   2) "token_expires_at" saved at login from the login response
// //      (expires_in) - only if the backend token is not a JWT
// // The frontend never decides the time by itself.
// // ------------------------------------------------------------


// export const getTokenExpiryMs = (token) => {
//     const payload = decodeJwtPayload(token);
//     if (payload && typeof payload.exp === "number") return payload.exp * 1000;

//     const stored = Number(localStorage.getItem("token_expires_at"));
//     return Number.isFinite(stored) && stored > 0 ? stored : null;
// };

// // true when the access token's time is over
// export const isAccessTokenExpired = (token, skewSeconds = 0) => {
//     const expiresAt = getTokenExpiryMs(token);
//     if (!expiresAt) return false;
//     return expiresAt <= Date.now() + skewSeconds * 1000;
// };

// // Call right after login with the login response (res.data)
// export const saveSessionExpiry = (loginData = {}) => {
//     // a JWT already carries its own expiry
//     const jwtPayload = decodeJwtPayload(loginData.access_token);
//     if (jwtPayload && typeof jwtPayload.exp === "number") {
//         localStorage.removeItem("token_expires_at");
//         return;
//     }

//     let expiresAt = null;
//     const seconds = Number(loginData.expires_in);
//     const minutes = Number(loginData.expires_in_minutes ? ? loginData.expire_minutes);
//     const absolute = loginData.expires_at ? new Date(loginData.expires_at).getTime() : NaN;

//     if (Number.isFinite(seconds) && seconds > 0) expiresAt = Date.now() + seconds * 1000;
//     else if (Number.isFinite(minutes) && minutes > 0) expiresAt = Date.now() + minutes * 60000;
//     else if (Number.isFinite(absolute) && absolute > 0) expiresAt = absolute;

//     // The backend sent no expiry: do not guess. A 401 from the API still logs out.
//     if (!expiresAt) {
//         localStorage.removeItem("token_expires_at");
//         return;
//     }

//     localStorage.setItem("token_expires_at", String(expiresAt));
// };

// // ------------------------------------------------------------
// // logout
// // ------------------------------------------------------------
// export const clearAuthentication = () => {
//     AUTH_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
// };

// export const markSessionExpired = (message = SESSION_EXPIRED_MESSAGE) => {
//     try {
//         sessionStorage.setItem(FLASH_KEY, message);
//     } catch {
//         /* storage not available */
//     }
// };

// // Login page: show "session expired" message once
// export const getSessionExpiredMessage = () => {
//     try {
//         return sessionStorage.getItem(FLASH_KEY) || "";
//     } catch {
//         return "";
//     }
// };

// export const clearSessionExpiredMessage = () => {
//     try {
//         sessionStorage.removeItem(FLASH_KEY);
//     } catch {
//         /* ignore */
//     }
// };

// // ------------------------------------------------------------
// // WHY was the user logged out?  (printed in the console and kept in
// // sessionStorage "JeevaAI_last_logout_reason" so it can be read after the redirect)
// // ------------------------------------------------------------
// const LOGOUT_REASON_KEY = "JeevaAI_last_logout_reason";

// const describeToken = (token) => {
//     const payload = decodeJwtPayload(token);
//     if (!payload) return "token is not a JWT";
//     const fmt = (sec) => (typeof sec === "number" ? new Date(sec * 1000).toLocaleString() : "-");
//     const lifetime =
//         typeof payload.exp === "number" && typeof payload.iat === "number" ?
//         `${Math.round((payload.exp - payload.iat) / 60)} min` :
//         "unknown";
//     return `issued ${fmt(payload.iat)}, expires ${fmt(payload.exp)}, token lifetime ${lifetime}, now ${new Date().toLocaleString()}`;
// };

// export const recordLogoutReason = (reason) => {
//     console.warn(`[auth] Logged out: ${reason}`);
//     try {
//         sessionStorage.setItem(LOGOUT_REASON_KEY, `${new Date().toLocaleString()} - ${reason}`);
//     } catch {
//         /* ignore */
//     }
// };

// const onAuthPage = () =>
//     AUTH_PAGES.some((page) => window.location.pathname.startsWith(page));

// let loggingOut = false;

// export const forceLogout = (message = SESSION_EXPIRED_MESSAGE, reason = "unknown") => {
//     if (loggingOut) return;
//     loggingOut = true;

//     recordLogoutReason(`${reason} | ${describeToken(getStoredToken())}`);
//     clearAuthentication();
//     markSessionExpired(message);

//     if (onAuthPage()) {
//         loggingOut = false;
//         return;
//     }

//     window.location.replace("/login");
// };

// // ------------------------------------------------------------
// // exact-time logout: fires at the moment the access token expires
// // ------------------------------------------------------------
// let expiryTimer = null;
// const MAX_TIMEOUT_MS = 2147483647; // setTimeout limit (~24 days)

// export const startSessionTimer = (rescheduled = false) => {
//     if (expiryTimer) {
//         clearTimeout(expiryTimer);
//         expiryTimer = null;
//     }

//     const expiresAt = getTokenExpiryMs(getStoredToken());
//     if (!expiresAt) return;

//     const delay = expiresAt - Date.now();
//     if (delay <= 0) {
//         forceLogout(SESSION_EXPIRED_MESSAGE, "access token time is over (expiry timer)");
//         return;
//     }

//     if (!rescheduled) {
//         console.info(
//             `[auth] Session will end at ${new Date(expiresAt).toLocaleString()} (in ${(delay / 60000).toFixed(1)} min)`
//         );
//     }

//     expiryTimer = setTimeout(() => {
//         expiryTimer = null;
//         startSessionTimer(true); // logs out now, or re-schedules if the delay was clamped
//     }, Math.min(delay, MAX_TIMEOUT_MS));
// };

// // ------------------------------------------------------------
// // 401 handling
// // ------------------------------------------------------------
// let confirming = null;

// // Asks the backend if the stored token is still valid (same call Login uses).
// // Resolves with the HTTP status of GET /auth/me (or null on a network error).
// const confirmSessionExpired = () => {
//     if (confirming) return confirming;

//     const token = getStoredToken();
//     if (!token) return Promise.resolve(null);

//     confirming = nativeFetch(`${config.BASE_URL}/auth/me`, {
//             headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
//         })
//         .then((response) => response.status)
//         .catch(() => null) // network problem -> do not log the user out
//         .finally(() => {
//             confirming = null;
//         });

//     return confirming;
// };

// const handleUnauthorized = async(url = "") => {
//     if (loggingOut || onAuthPage()) return;
//     if (AUTH_URL_PATTERN.test(String(url))) return;

//     const token = getStoredToken();
//     if (!token && !localStorage.getItem("JeevaAI_auth")) return;

//     if (isAccessTokenExpired(token)) {
//         forceLogout(SESSION_EXPIRED_MESSAGE, `API ${url} returned 401 and the access token time was over`);
//         return;
//     }

//     const meStatus = await confirmSessionExpired();
//     if (meStatus === 401) {
//         forceLogout(
//             SESSION_EXPIRED_MESSAGE,
//             `API ${url} returned 401 and GET /auth/me also returned 401 (the backend rejected the token / session)`
//         );
//     }
// };

// const onResponseError = (error) => {
//     if (error ? .response ? .status === 401) {
//         handleUnauthorized(error.config ? .url || "");
//     }
//     return Promise.reject(error);
// };

// // ------------------------------------------------------------
// // install (runs once, when this file is imported)
// // ------------------------------------------------------------
// const install = () => {
//     if (window.__ravanaiAuthSessionInstalled) return;
//     window.__ravanaiAuthSessionInstalled = true;

//     // 1) default axios + every axios.create() client made after this point
//     axios.interceptors.response.use((response) => response, onResponseError);

//     const originalCreate = axios.create.bind(axios);
//     axios.create = (...args) => {
//         const instance = originalCreate(...args);
//         instance.interceptors.response.use((response) => response, onResponseError);
//         return instance;
//     };

//     // 2) fetch() calls to our backend
//     window.fetch = async(...args) => {
//         const response = await nativeFetch(...args);

//         if (response.status === 401) {
//             const first = args[0];
//             const url = typeof first === "string" ? first : first ? .url || "";
//             if (url.startsWith(config.BASE_URL)) handleUnauthorized(url);
//         }

//         return response;
//     };

//     // 3) JWT "exp" watcher: app start, every 20s, and when the tab is used again
//     const checkExpiry = () => {
//         const token = getStoredToken();
//         if (token && isAccessTokenExpired(token)) {
//             forceLogout(SESSION_EXPIRED_MESSAGE, "access token time is over (periodic check)");
//         }
//     };

//     checkExpiry();
//     startSessionTimer(); // exact moment of expiry
//     setInterval(checkExpiry, 20000); // safety net (e.g. laptop was asleep)
//     window.addEventListener("focus", checkExpiry);
//     document.addEventListener("visibilitychange", () => {
//         if (document.visibilityState === "visible") checkExpiry();
//     });

//     // 4) logged out in another tab -> this tab goes to login too
//     window.addEventListener("storage", (event) => {
//         if (event.key === "JeevaAI_auth" && !event.newValue && !onAuthPage()) {
//             window.location.replace("/login");
//         }
//     });
// };

// install();


import axios from "axios";
import config from "../config/Config";

// ============================================================
// AUTH SESSION  -  automatic logout when the backend session expires
//
// This file must be imported FIRST in main.jsx (before App), because it
// patches axios / fetch BEFORE the API files create their axios clients.
//
// What it does
//   1. Token expired (JWT "exp")  -> logout (on app start, every 20s, on tab focus)
//   2. Any API call answers 401   -> checks GET /auth/me; if that is 401 too -> logout
//   3. Another tab logs out       -> this tab goes to /login as well
// ============================================================

const AUTH_STORAGE_KEYS = [
    "JeevaAI_auth",
    "ravanai_auth", // old name (cleaned up for old sessions)
    "access_token",
    "accessToken",
    "refresh_token",
    "JeevaAI_user",
    "ravanai_user", // old name
    "token_expires_at",
];

const FLASH_KEY = "JeevaAI_session_expired";
export const SESSION_EXPIRED_MESSAGE =
    "Your session has expired. Please log in again.";

const AUTH_PAGES = ["/login", "/register"];
// 401 from these endpoints means "wrong credentials" (or a public demo call), not "session expired"
const AUTH_URL_PATTERN = /\/auth\/(login|register|forgot|reset|verify|refresh)|\/demo\//i;

const nativeFetch = window.fetch.bind(window);

// ------------------------------------------------------------
// token helpers
// ------------------------------------------------------------
export const getStoredToken = () => {
    const direct =
        localStorage.getItem("access_token") || localStorage.getItem("accessToken");
    if (direct) return direct.trim();

    try {
        const auth = JSON.parse(localStorage.getItem("JeevaAI_auth") || "{}");
        return String(auth.token || auth.access_token || "").trim();
    } catch (e) {
        return "";
    }
};

const decodeJwtPayload = (token) => {
    try {
        const part = String(token || "").split(".")[1];
        if (!part) return null;
        const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
        const json = decodeURIComponent(
            atob(base64)
            .split("")
            .map((char) => "%" + ("00" + char.charCodeAt(0).toString(16)).slice(-2))
            .join("")
        );
        return JSON.parse(json);
    } catch (e) {
        return null;
    }
};

// ------------------------------------------------------------
// token expiry
//   1) JWT "exp"  = the backend's real expiry
//      (backend: ACCESS_TOKEN_EXPIRE_MINUTES, e.g. 200 minutes after login)
//   2) "token_expires_at" saved at login from the login response
//      (expires_in) - only if the backend token is not a JWT
// The frontend never decides the time by itself.
// ------------------------------------------------------------

export const getTokenExpiryMs = (token) => {
    const payload = decodeJwtPayload(token);
    if (payload && typeof payload.exp === "number") return payload.exp * 1000;

    const stored = Number(localStorage.getItem("token_expires_at"));
    return Number.isFinite(stored) && stored > 0 ? stored : null;
};

// true when the access token's time is over
export const isAccessTokenExpired = (token, skewSeconds = 0) => {
    const expiresAt = getTokenExpiryMs(token);
    if (!expiresAt) return false;
    return expiresAt <= Date.now() + skewSeconds * 1000;
};

// Call right after login with the login response (res.data)
export const saveSessionExpiry = (loginData = {}) => {
    // a JWT already carries its own expiry
    const jwtPayload = decodeJwtPayload(loginData.access_token);
    if (jwtPayload && typeof jwtPayload.exp === "number") {
        localStorage.removeItem("token_expires_at");
        return;
    }

    let expiresAt = null;
    const seconds = Number(loginData.expires_in);
    const minutesRaw =
        loginData.expires_in_minutes !== null && loginData.expires_in_minutes !== undefined ?
        loginData.expires_in_minutes :
        loginData.expire_minutes;
    const minutes = Number(minutesRaw);
    const absolute = loginData.expires_at ? new Date(loginData.expires_at).getTime() : NaN;

    if (Number.isFinite(seconds) && seconds > 0) expiresAt = Date.now() + seconds * 1000;
    else if (Number.isFinite(minutes) && minutes > 0) expiresAt = Date.now() + minutes * 60000;
    else if (Number.isFinite(absolute) && absolute > 0) expiresAt = absolute;

    // The backend sent no expiry: do not guess. A 401 from the API still logs out.
    if (!expiresAt) {
        localStorage.removeItem("token_expires_at");
        return;
    }

    localStorage.setItem("token_expires_at", String(expiresAt));
};

// ------------------------------------------------------------
// logout
// ------------------------------------------------------------
export const clearAuthentication = () => {
    AUTH_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
};

export const markSessionExpired = (message = SESSION_EXPIRED_MESSAGE) => {
    try {
        sessionStorage.setItem(FLASH_KEY, message);
    } catch (e) {
        /* storage not available */
    }
};

// Login page: show "session expired" message once
export const getSessionExpiredMessage = () => {
    try {
        return sessionStorage.getItem(FLASH_KEY) || "";
    } catch (e) {
        return "";
    }
};

export const clearSessionExpiredMessage = () => {
    try {
        sessionStorage.removeItem(FLASH_KEY);
    } catch (e) {
        /* ignore */
    }
};

// ------------------------------------------------------------
// WHY was the user logged out?  (printed in the console and kept in
// sessionStorage "JeevaAI_last_logout_reason" so it can be read after the redirect)
// ------------------------------------------------------------
const LOGOUT_REASON_KEY = "JeevaAI_last_logout_reason";

const describeToken = (token) => {
    const payload = decodeJwtPayload(token);
    if (!payload) return "token is not a JWT";
    const fmt = (sec) => (typeof sec === "number" ? new Date(sec * 1000).toLocaleString() : "-");
    const lifetime =
        typeof payload.exp === "number" && typeof payload.iat === "number" ?
        `${Math.round((payload.exp - payload.iat) / 60)} min` :
        "unknown";
    return `issued ${fmt(payload.iat)}, expires ${fmt(payload.exp)}, token lifetime ${lifetime}, now ${new Date().toLocaleString()}`;
};

export const recordLogoutReason = (reason) => {
    console.warn(`[auth] Logged out: ${reason}`);
    try {
        sessionStorage.setItem(LOGOUT_REASON_KEY, `${new Date().toLocaleString()} - ${reason}`);
    } catch (e) {
        /* ignore */
    }
};

const onAuthPage = () =>
    AUTH_PAGES.some((page) => window.location.pathname.startsWith(page));

let loggingOut = false;

export const forceLogout = (message = SESSION_EXPIRED_MESSAGE, reason = "unknown") => {
    if (loggingOut) return;
    loggingOut = true;

    recordLogoutReason(`${reason} | ${describeToken(getStoredToken())}`);
    clearAuthentication();
    markSessionExpired(message);

    if (onAuthPage()) {
        loggingOut = false;
        return;
    }

    window.location.replace("/login");
};

// ------------------------------------------------------------
// exact-time logout: fires at the moment the access token expires
// ------------------------------------------------------------
let expiryTimer = null;
const MAX_TIMEOUT_MS = 2147483647; // setTimeout limit (~24 days)

export const startSessionTimer = (rescheduled = false) => {
    if (expiryTimer) {
        clearTimeout(expiryTimer);
        expiryTimer = null;
    }

    const expiresAt = getTokenExpiryMs(getStoredToken());
    if (!expiresAt) return;

    const delay = expiresAt - Date.now();
    if (delay <= 0) {
        forceLogout(SESSION_EXPIRED_MESSAGE, "access token time is over (expiry timer)");
        return;
    }

    if (!rescheduled) {
        console.info(
            `[auth] Session will end at ${new Date(expiresAt).toLocaleString()} (in ${(delay / 60000).toFixed(1)} min)`
        );
    }

    expiryTimer = setTimeout(() => {
        expiryTimer = null;
        startSessionTimer(true); // logs out now, or re-schedules if the delay was clamped
    }, Math.min(delay, MAX_TIMEOUT_MS));
};

// ------------------------------------------------------------
// 401 handling
// ------------------------------------------------------------
let confirming = null;

// Asks the backend if the stored token is still valid (same call Login uses).
// Resolves with the HTTP status of GET /auth/me (or null on a network error).
const confirmSessionExpired = () => {
    if (confirming) return confirming;

    const token = getStoredToken();
    if (!token) return Promise.resolve(null);

    confirming = nativeFetch(`${config.BASE_URL}/auth/me`, {
            headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
        })
        .then((response) => response.status)
        .catch(() => null) // network problem -> do not log the user out
        .finally(() => {
            confirming = null;
        });

    return confirming;
};

const handleUnauthorized = async(url = "") => {
    if (loggingOut || onAuthPage()) return;
    if (AUTH_URL_PATTERN.test(String(url))) return;

    const token = getStoredToken();
    if (!token && !localStorage.getItem("JeevaAI_auth")) return;

    if (isAccessTokenExpired(token)) {
        forceLogout(SESSION_EXPIRED_MESSAGE, `API ${url} returned 401 and the access token time was over`);
        return;
    }

    const meStatus = await confirmSessionExpired();
    if (meStatus === 401) {
        forceLogout(
            SESSION_EXPIRED_MESSAGE,
            `API ${url} returned 401 and GET /auth/me also returned 401 (the backend rejected the token / session)`
        );
    }
};

const onResponseError = (error) => {
    const status = error && error.response ? error.response.status : null;
    if (status === 401) {
        const reqUrl = error.config && error.config.url ? error.config.url : "";
        handleUnauthorized(reqUrl);
    }
    return Promise.reject(error);
};

// ------------------------------------------------------------
// install (runs once, when this file is imported)
// ------------------------------------------------------------
const install = () => {
    if (window.__ravanaiAuthSessionInstalled) return;
    window.__ravanaiAuthSessionInstalled = true;

    // 1) default axios + every axios.create() client made after this point
    axios.interceptors.response.use((response) => response, onResponseError);

    const originalCreate = axios.create.bind(axios);
    axios.create = (...args) => {
        const instance = originalCreate(...args);
        instance.interceptors.response.use((response) => response, onResponseError);
        return instance;
    };

    // 2) fetch() calls to our backend
    window.fetch = async(...args) => {
        const response = await nativeFetch(...args);

        if (response.status === 401) {
            const first = args[0];
            const url = typeof first === "string" ? first : (first && first.url) || "";
            if (url.startsWith(config.BASE_URL)) handleUnauthorized(url);
        }

        return response;
    };

    // 3) JWT "exp" watcher: app start, every 20s, and when the tab is used again
    const checkExpiry = () => {
        const token = getStoredToken();
        if (token && isAccessTokenExpired(token)) {
            forceLogout(SESSION_EXPIRED_MESSAGE, "access token time is over (periodic check)");
        }
    };

    checkExpiry();
    startSessionTimer(); // exact moment of expiry
    setInterval(checkExpiry, 20000); // safety net (e.g. laptop was asleep)
    window.addEventListener("focus", checkExpiry);
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") checkExpiry();
    });

    // 4) logged out in another tab -> this tab goes to login too
    window.addEventListener("storage", (event) => {
        if (event.key === "JeevaAI_auth" && !event.newValue && !onAuthPage()) {
            window.location.replace("/login");
        }
    });
};

install();