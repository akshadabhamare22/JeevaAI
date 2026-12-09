// import { apiRequest } from "./settingsHttp";

// /**
//  * Backend: /api/v1/users  (admin / superadmin only)
//  */
// const usersApi = {
//   getUsers: () => apiRequest("get", "/users"),

//   createUser: ({
//     email,
//     firstName,
//     lastName,
//     phoneCountryCode,
//     phoneNumber,
//     password,
//     role,
//   }) =>
//     apiRequest("post", "/users", {
//       email: email.trim().toLowerCase(),
//       first_name: firstName.trim(),
//       last_name: lastName.trim(),
//       phone_country_code: phoneCountryCode.trim(),
//       phone_number: phoneNumber.trim(),
//       password,
//       role,
//     }),

//   // changes: { role?: "user" | "admin", is_active?: boolean }
//   updateUser: (userId, changes) =>
//     apiRequest("patch", "/users/" + userId, changes),
// };

// export default usersApi;



import { apiRequest } from "./settingsHttp";

/**
 * Backend: /api/v1/users  (admin / superadmin only)
 */
const usersApi = {
  getUsers: () => apiRequest("get", "/users"),

  createUser: ({
    email,
    firstName,
    lastName,
    phoneCountryCode,
    phoneNumber,
    password,
    role,
  }) =>
    apiRequest("post", "/users", {
      email: email.trim().toLowerCase(),
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      phone_country_code: phoneCountryCode.trim(),
      phone_number: phoneNumber.trim(),
      password,
      role,
    }),

  // changes: { role?: "user" | "admin", is_active?: boolean }
  updateUser: (userId, changes) =>
    apiRequest("patch", "/users/" + userId, changes),
};

export default usersApi;