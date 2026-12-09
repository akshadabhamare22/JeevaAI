// import { apiRequest } from "./settingsHttp";

// /**
//  * Backend: GET/PATCH /api/v1/organization  (the caller's own organization)
//  */
// const organizationApi = {
//   getOrganization: () => apiRequest("get", "/organization"),

//   // payload keys: name, email, phone
//   updateOrganization: (payload) => apiRequest("patch", "/organization", payload),
// };

// export default organizationApi;




import { apiRequest } from "./settingsHttp";

/**
 * Backend: GET/PATCH /api/v1/organization  (the caller's own organization)
 */
const organizationApi = {
  getOrganization: () => apiRequest("get", "/organization"),

  // payload keys: name, email, phone
  updateOrganization: (payload) => apiRequest("patch", "/organization", payload),
};

export default organizationApi;