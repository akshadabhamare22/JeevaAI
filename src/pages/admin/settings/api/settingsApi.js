// import { apiRequest } from "./settingsHttp";

// /**
//  * Settings tab: profile, activity, password, 2FA, sessions.
//  * Backend: /api/v1/settings/*
//  */
// const settingsApi = {
//   // ---------- Profile ----------
//   getProfile: () => apiRequest("get", "/settings/profile"),

//   updateProfile: ({ firstName, lastName }) =>
//     apiRequest("patch", "/settings/profile", {
//       first_name: firstName.trim(),
//       last_name: lastName.trim(),
//     }),

//   // ---------- Recent activity ----------
//   getActivity: ({ limit = 20, offset = 0 } = {}) =>
//     apiRequest("get", "/settings/activity", null, { limit, offset }),

//   // ---------- Password ----------
//   changePassword: (currentPassword, newPassword) =>
//     apiRequest("post", "/settings/change-password", {
//       current_password: currentPassword,
//       new_password: newPassword,
//     }),

//   // ---------- Two-factor authentication ----------
//   getTwoFactorStatus: () => apiRequest("get", "/settings/2fa/status"),

//   // returns { message, secret, provisioning_uri, qr_code }
//   setupTwoFactor: () => apiRequest("post", "/settings/2fa/setup"),

//   verifyTwoFactor: (code) =>
//     apiRequest("post", "/settings/2fa/verify", { code }),

//   disableTwoFactor: (currentPassword, code) =>
//     apiRequest("post", "/settings/2fa/disable", {
//       current_password: currentPassword,
//       code,
//     }),

//   // ---------- Login sessions ----------
//   getSessions: () => apiRequest("get", "/settings/sessions"),

//   revokeSession: (sessionId) =>
//     apiRequest("delete", "/settings/sessions/" + sessionId),

//   revokeOtherSessions: () =>
//     apiRequest("post", "/settings/sessions/logout-all"),
// };

// export default settingsApi;





import { apiRequest } from "./settingsHttp";

/**
 * Settings tab: profile, activity, password, 2FA, sessions.
 * Backend: /api/v1/settings/*
 */
const settingsApi = {
  // ---------- Profile ----------
  getProfile: () => apiRequest("get", "/settings/profile"),

  updateProfile: ({ firstName, lastName }) =>
    apiRequest("patch", "/settings/profile", {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
    }),

  // ---------- Recent activity ----------
  getActivity: ({ limit = 20, offset = 0 } = {}) =>
    apiRequest("get", "/settings/activity", null, { limit, offset }),

  // ---------- Password ----------
  changePassword: (currentPassword, newPassword) =>
    apiRequest("post", "/settings/change-password", {
      current_password: currentPassword,
      new_password: newPassword,
    }),

  // ---------- Two-factor authentication ----------
  getTwoFactorStatus: () => apiRequest("get", "/settings/2fa/status"),

  // returns { message, secret, provisioning_uri, qr_code }
  setupTwoFactor: () => apiRequest("post", "/settings/2fa/setup"),

  verifyTwoFactor: (code) =>
    apiRequest("post", "/settings/2fa/verify", { code }),

  disableTwoFactor: (currentPassword, code) =>
    apiRequest("post", "/settings/2fa/disable", {
      current_password: currentPassword,
      code,
    }),

  // ---------- Login sessions ----------
  getSessions: () => apiRequest("get", "/settings/sessions"),

  revokeSession: (sessionId) =>
    apiRequest("delete", "/settings/sessions/" + sessionId),

  revokeOtherSessions: () =>
    apiRequest("post", "/settings/sessions/logout-all"),
};

export default settingsApi;