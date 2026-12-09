// import { apiRequest } from "./settingsHttp";

// /**
//  * Backend: /api/v1/api-keys  (organization admins only)
//  *
//  * createApiKey returns the FULL key once: { id, name, prefix, ..., key }
//  * getApiKeys only returns the prefix afterwards.
//  */
// const apiKeysApi = {
//   getApiKeys: () => apiRequest("get", "/api-keys"),

//   createApiKey: (name, expiresInDays) => {
//     const payload = { name: name.trim() };

//     if (expiresInDays) {
//       payload.expires_in_days = Number(expiresInDays);
//     }

//     return apiRequest("post", "/api-keys", payload);
//   },

//   // Backend returns 204 No Content
//   revokeApiKey: (keyId) => apiRequest("delete", "/api-keys/" + keyId),
// };

// export default apiKeysApi;




import { apiRequest } from "./settingsHttp";

/**
 * Backend: /api/v1/api-keys  (organization admins only)
 *
 * createApiKey returns the FULL key once: { id, name, prefix, ..., key }
 * getApiKeys only returns the prefix afterwards.
 */
const apiKeysApi = {
  getApiKeys: () => apiRequest("get", "/api-keys"),

  createApiKey: (name, expiresInDays) => {
    const payload = { name: name.trim() };

    if (expiresInDays) {
      payload.expires_in_days = Number(expiresInDays);
    }

    return apiRequest("post", "/api-keys", payload);
  },

  // Backend returns 204 No Content
  revokeApiKey: (keyId) => apiRequest("delete", "/api-keys/" + keyId),
};

export default apiKeysApi;