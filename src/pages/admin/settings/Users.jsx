// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import { toast } from "react-toastify";
// import {
//   UsersRound,
//   UserPlus,
//   Search,
//   Mail,
//   Shield,
//   Loader2,
//   Copy,
//   RefreshCw,
// } from "lucide-react";

// import usersApi from "./api/usersApi";
// import settingsApi from "./api/settingsApi";
// import { copyText } from "./settingsUtils";

// const emptyInvite = {
//   email: "",
//   firstName: "",
//   lastName: "",
//   phoneCountryCode: "+91",
//   phoneNumber: "",
//   password: "",
//   role: "user",
// };

// const fullName = (user) =>
//   user.full_name || `${user.first_name || ""} ${user.last_name || ""}`.trim();

// /** 12-char temporary password containing letters and digits */
// const generatePassword = () => {
//   const chars =
//     "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
//   const values = new Uint32Array(12);
//   crypto.getRandomValues(values);

//   let result = Array.from(values, (v) => chars[v % chars.length]).join("");

//   // Guarantee at least one letter and one digit
//   if (!/\d/.test(result)) result = result.slice(0, 11) + "7";
//   if (!/[A-Za-z]/.test(result)) result = "k" + result.slice(1);

//   return result;
// };

// export default function Users() {
//   const [activeTab, setActiveTab] = useState("members");
//   const [search, setSearch] = useState("");

//   const [users, setUsers] = useState([]);
//   const [currentUser, setCurrentUser] = useState(null);

//   const [loading, setLoading] = useState(true);
//   const [loadError, setLoadError] = useState("");
//   const [busyId, setBusyId] = useState(null);

//   const [inviteData, setInviteData] = useState({
//     ...emptyInvite,
//     password: generatePassword(),
//   });
//   const [errors, setErrors] = useState({});
//   const [inviting, setInviting] = useState(false);

//   // Credentials of the user that was just created (no email is sent by the backend)
//   const [createdCredentials, setCreatedCredentials] = useState(null);

//   // =========================================
//   // LOAD USERS
//   // =========================================

//   const loadUsers = useCallback(async () => {
//     try {
//       const [list, me] = await Promise.all([
//         usersApi.getUsers(),
//         settingsApi.getProfile(),
//       ]);

//       setUsers(Array.isArray(list) ? list : []);
//       setCurrentUser(me);
//       setLoadError("");
//     } catch (error) {
//       setLoadError(error.message);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadUsers();
//   }, [loadUsers]);

//   // =========================================
//   // INVITE INPUT CHANGE
//   // =========================================

//   const handleInviteChange = (e) => {
//     const { name, value } = e.target;

//     setInviteData((prev) => ({ ...prev, [name]: value }));
//     setErrors((prev) => ({ ...prev, [name]: "" }));
//   };

//   // =========================================
//   // INVITE SUBMIT
//   // =========================================

//   const handleInvite = async (e) => {
//     e.preventDefault();

//     const newErrors = {};

//     if (
//       !inviteData.email.trim() ||
//       !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteData.email.trim())
//     ) {
//       newErrors.email = "Please enter a valid email address.";
//     }

//     if (!inviteData.firstName.trim()) {
//       newErrors.firstName = "First name is required.";
//     }

//     if (!inviteData.lastName.trim()) {
//       newErrors.lastName = "Last name is required.";
//     }

//     if (!/^\+?\d{1,4}$/.test(inviteData.phoneCountryCode.trim())) {
//       newErrors.phoneCountryCode = "Use a code like +91.";
//     }

//     const digits = inviteData.phoneNumber.replace(/[\s\-()]/g, "");
//     if (!/^\d{6,15}$/.test(digits)) {
//       newErrors.phoneNumber = "Enter 6 to 15 digits.";
//     }

//     if (inviteData.password.length < 8) {
//       newErrors.password = "Password must be at least 8 characters.";
//     } else if (inviteData.password.length > 72) {
//       newErrors.password = "Password must be 72 characters or fewer.";
//     }

//     setErrors(newErrors);

//     if (Object.keys(newErrors).length > 0) {
//       return;
//     }

//     setInviting(true);

//     try {
//       const created = await usersApi.createUser({
//         ...inviteData,
//         phoneNumber: digits,
//       });

//       setUsers((prev) => [created, ...prev]);

//       setCreatedCredentials({
//         name: fullName(created),
//         email: created.email,
//         password: inviteData.password,
//       });

//       setInviteData({ ...emptyInvite, password: generatePassword() });
//       setErrors({});
//       setActiveTab("members");

//       toast.success("User created successfully!");
//     } catch (error) {
//       if (/email/i.test(error.message)) {
//         setErrors({ email: error.message });
//       } else {
//         toast.error(error.message);
//       }
//     } finally {
//       setInviting(false);
//     }
//   };

//   // =========================================
//   // CHANGE ROLE / ACTIVATE / DEACTIVATE
//   // =========================================

//   const applyChange = async (user, changes, successMessage) => {
//     setBusyId(user.id);

//     try {
//       const updated = await usersApi.updateUser(user.id, changes);

//       setUsers((prev) =>
//         prev.map((item) => (item.id === user.id ? updated : item))
//       );

//       toast.success(successMessage);
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setBusyId(null);
//     }
//   };

//   const handleRoleChange = (user, role) => {
//     if (role === user.role) return;

//     applyChange(user, { role }, `${fullName(user)} is now ${role}.`);
//   };

//   const handleToggleActive = (user) => {
//     if (
//       user.is_active &&
//       !window.confirm(
//         `Deactivate ${fullName(user)}? They will no longer be able to log in.`
//       )
//     ) {
//       return;
//     }

//     applyChange(
//       user,
//       { is_active: !user.is_active },
//       user.is_active
//         ? `${fullName(user)} was deactivated.`
//         : `${fullName(user)} was activated.`
//     );
//   };

//   // =========================================
//   // FILTER USERS
//   // =========================================

//   const filteredUsers = useMemo(() => {
//     const term = search.trim().toLowerCase();

//     if (!term) return users;

//     return users.filter(
//       (user) =>
//         fullName(user).toLowerCase().includes(term) ||
//         (user.email || "").toLowerCase().includes(term) ||
//         (user.role || "").toLowerCase().includes(term)
//     );
//   }, [users, search]);

//   if (loading) {
//     return (
//       <div className="flex min-h-[300px] items-center justify-center text-zinc-500">
//         <Loader2 size={22} className="animate-spin" />
//       </div>
//     );
//   }

//   if (loadError) {
//     return (
//       <div className="mx-auto max-w-[800px] px-7 py-10">
//         <div className="rounded-xl border border-red-500/30 bg-red-500/[0.05] p-5 text-[14px] text-red-400">
//           {loadError}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-[800px] px-7 py-10 text-white">

//       {/* =========================================
//           HEADER
//       ========================================= */}

//       <div className="mb-7 flex items-start justify-between">
//         <div>
//           <h2 className="text-[26px] font-bold tracking-tight">
//             User Management
//           </h2>

//           <p className="mt-1 text-[14px] text-zinc-500">
//             {users.length} user{users.length !== 1 ? "s" : ""} in your
//             organization
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => {
//             setActiveTab("invite");
//             setErrors({});
//           }}
//           className="
//             flex items-center gap-2
//             rounded-lg
//             bg-cyan-400
//             px-4 py-2.5
//             text-[13px]
//             font-semibold
//             text-[#041015]
//             transition
//             hover:bg-cyan-300
//           "
//         >
//           <UserPlus size={17} />
//           Invite User
//         </button>
//       </div>

//       {/* =========================================
//           TABS
//       ========================================= */}

//       <div className="mb-6 flex rounded-xl border border-white/[0.08] bg-[#0d0d10] p-1">

//         <button
//           type="button"
//           onClick={() => setActiveTab("members")}
//           className={`
//             flex flex-1
//             items-center justify-center
//             gap-2
//             rounded-lg
//             py-3
//             text-[14px]
//             font-semibold
//             transition
//             ${
//               activeTab === "members"
//                 ? "bg-white/[0.06] text-zinc-100"
//                 : "text-zinc-500 hover:text-zinc-300"
//             }
//           `}
//         >
//           <UsersRound size={17} />

//           Members

//           <span
//             className="
//               flex h-5 min-w-5
//               items-center justify-center
//               rounded-full
//               bg-cyan-400/[0.15]
//               px-1.5
//               text-[11px]
//               text-cyan-400
//             "
//           >
//             {users.length}
//           </span>
//         </button>

//         <button
//           type="button"
//           onClick={() => {
//             setActiveTab("invite");
//             setErrors({});
//           }}
//           className={`
//             flex flex-1
//             items-center justify-center
//             gap-2
//             rounded-lg
//             py-3
//             text-[14px]
//             font-semibold
//             transition
//             ${
//               activeTab === "invite"
//                 ? "bg-white/[0.06] text-zinc-100"
//                 : "text-zinc-500 hover:text-zinc-300"
//             }
//           `}
//         >
//           <UserPlus size={17} />

//           Invite
//         </button>
//       </div>

//       {/* =========================================
//           CREDENTIALS OF NEW USER (shown once)
//       ========================================= */}

//       {createdCredentials && (
//         <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/[0.05] p-5">
//           <p className="text-[14px] font-semibold text-green-400">
//             {createdCredentials.name} was added
//           </p>

//           <p className="mt-1 text-[12px] text-zinc-400">
//             No email is sent automatically. Share these login details with
//             them securely. The password will not be shown again.
//           </p>

//           <div className="mt-3 flex items-center gap-2">
//             <code className="min-w-0 flex-1 truncate rounded-md bg-[#171719] px-3 py-2 text-[12px] text-zinc-200">
//               {createdCredentials.email} / {createdCredentials.password}
//             </code>

//             <button
//               type="button"
//               onClick={async () => {
//                 const ok = await copyText(
//                   `Email: ${createdCredentials.email}\nPassword: ${createdCredentials.password}`
//                 );
//                 ok
//                   ? toast.success("Login details copied.")
//                   : toast.error("Unable to copy.");
//               }}
//               className="
//                 flex items-center gap-2
//                 rounded-lg
//                 bg-cyan-400
//                 px-3 py-2
//                 text-[12px]
//                 font-semibold
//                 text-[#041015]
//                 hover:bg-cyan-300
//               "
//             >
//               <Copy size={14} />
//               Copy
//             </button>

//             <button
//               type="button"
//               onClick={() => setCreatedCredentials(null)}
//               className="px-2 text-[12px] text-zinc-400 hover:text-white"
//             >
//               Dismiss
//             </button>
//           </div>
//         </div>
//       )}

//       {/* =========================================
//           MEMBERS
//       ========================================= */}

//       {activeTab === "members" && (
//         <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10]">

//           <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-5">

//             <div className="flex items-center gap-3">
//               <h3 className="text-[18px] font-bold">
//                 Members &amp; Permissions
//               </h3>

//               <span
//                 className="
//                   flex h-6 min-w-6
//                   items-center justify-center
//                   rounded-full
//                   bg-white/[0.06]
//                   px-2
//                   text-[11px]
//                   text-zinc-400
//                 "
//               >
//                 {users.length}
//               </span>
//             </div>

//             <div className="relative">
//               <Search
//                 size={16}
//                 className="
//                   absolute
//                   left-3
//                   top-1/2
//                   -translate-y-1/2
//                   text-zinc-600
//                 "
//               />

//               <input
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search by name, email, or role"
//                 className="
//                   h-[40px]
//                   w-[290px]
//                   rounded-lg
//                   border border-white/[0.08]
//                   bg-[#111114]
//                   pl-9 pr-3
//                   text-[12px]
//                   text-zinc-200
//                   outline-none
//                   placeholder:text-zinc-600
//                   focus:border-cyan-400/50
//                 "
//               />
//             </div>
//           </div>

//           <div
//             className="
//               grid
//               grid-cols-[1fr_150px_130px]
//               border-b
//               border-white/[0.07]
//               px-6 py-4
//               text-[11px]
//               font-semibold
//               uppercase
//               tracking-wide
//               text-zinc-500
//             "
//           >
//             <span>Member</span>
//             <span>Role</span>
//             <span className="text-right">Actions</span>
//           </div>

//           {filteredUsers.length > 0 ? (
//             filteredUsers.map((user) => {
//               const isSelf = currentUser && user.id === currentUser.id;
//               const isSuperadmin = user.role === "superadmin";
//               const busy = busyId === user.id;
//               const name = fullName(user);

//               return (
//                 <div
//                   key={user.id}
//                   className={`
//                     grid
//                     grid-cols-[1fr_150px_130px]
//                     items-center
//                     px-6 py-4
//                     ${user.is_active ? "" : "opacity-60"}
//                   `}
//                 >

//                   {/* Member */}

//                   <div className="flex min-w-0 items-center gap-3">

//                     <div
//                       className="
//                         flex h-10 w-10 shrink-0
//                         items-center justify-center
//                         rounded-full
//                         bg-cyan-400/[0.12]
//                         text-[13px]
//                         font-bold
//                         text-cyan-400
//                       "
//                     >
//                       {name
//                         .split(" ")
//                         .filter(Boolean)
//                         .map((word) => word[0])
//                         .join("")
//                         .slice(0, 2)
//                         .toUpperCase()}
//                     </div>

//                     <div className="min-w-0">
//                       <div className="flex items-center gap-2">

//                         <p className="truncate text-[14px] font-semibold">
//                           {name}
//                         </p>

//                         {isSelf && (
//                           <span
//                             className="
//                               rounded-full
//                               bg-white/[0.06]
//                               px-2 py-0.5
//                               text-[9px]
//                               font-semibold
//                               text-zinc-400
//                             "
//                           >
//                             You
//                           </span>
//                         )}

//                         {!user.is_active && (
//                           <span className="rounded-full bg-red-500/[0.10] px-2 py-0.5 text-[9px] font-semibold text-red-400">
//                             Inactive
//                           </span>
//                         )}
//                       </div>

//                       <p className="mt-0.5 truncate text-[12px] text-zinc-500">
//                         {user.email}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Role */}

//                   <div>
//                     {isSelf || isSuperadmin ? (
//                       <span
//                         className="
//                           inline-flex
//                           items-center gap-1
//                           rounded-full
//                           border border-cyan-400/40
//                           bg-cyan-400/[0.08]
//                           px-3 py-1
//                           text-[11px]
//                           font-bold
//                           uppercase
//                           text-cyan-400
//                         "
//                       >
//                         <Shield size={12} />
//                         {user.role}
//                       </span>
//                     ) : (
//                       <select
//                         value={user.role}
//                         disabled={busy}
//                         onChange={(e) =>
//                           handleRoleChange(user, e.target.value)
//                         }
//                         className="
//                           h-[34px]
//                           rounded-lg
//                           border border-white/[0.08]
//                           bg-[#111114]
//                           px-2
//                           text-[12px]
//                           font-semibold
//                           uppercase
//                           text-cyan-400
//                           outline-none
//                           focus:border-cyan-400/60
//                           disabled:opacity-50
//                         "
//                       >
//                         <option value="user">USER</option>
//                         <option value="admin">ADMIN</option>
//                       </select>
//                     )}
//                   </div>

//                   {/* Actions */}

//                   <div className="text-right">
//                     {isSelf ? (
//                       <span className="text-[12px] italic text-zinc-600">
//                         Current user
//                       </span>
//                     ) : isSuperadmin ? (
//                       <span className="text-[12px] italic text-zinc-600">
//                         —
//                       </span>
//                     ) : (
//                       <button
//                         type="button"
//                         disabled={busy}
//                         onClick={() => handleToggleActive(user)}
//                         className={`
//                           text-[12px]
//                           disabled:opacity-50
//                           ${
//                             user.is_active
//                               ? "text-red-400 hover:text-red-300"
//                               : "text-green-400 hover:text-green-300"
//                           }
//                         `}
//                       >
//                         {busy ? (
//                           <Loader2 size={14} className="inline animate-spin" />
//                         ) : user.is_active ? (
//                           "Deactivate"
//                         ) : (
//                           "Activate"
//                         )}
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               );
//             })
//           ) : (
//             <div className="px-6 py-12 text-center text-sm text-zinc-500">
//               No users found.
//             </div>
//           )}
//         </div>
//       )}

//       {/* =========================================
//           INVITE TAB
//       ========================================= */}

//       {activeTab === "invite" && (
//         <InviteForm
//           inviteData={inviteData}
//           errors={errors}
//           inviting={inviting}
//           handleInviteChange={handleInviteChange}
//           handleInvite={handleInvite}
//           setInviteData={setInviteData}
//           onCancel={() => {
//             setErrors({});
//             setActiveTab("members");
//           }}
//         />
//       )}
//     </div>
//   );
// }

// /* =========================================
//    INVITE FORM
// ========================================= */

// const inputClass = (hasError) => `
//   h-[46px]
//   w-full
//   rounded-lg
//   border
//   bg-[#111114]
//   text-sm
//   text-zinc-100
//   outline-none
//   placeholder:text-zinc-600
//   ${
//     hasError
//       ? "border-red-500 focus:border-red-500"
//       : "border-white/[0.08] focus:border-cyan-400/60"
//   }
// `;

// function InviteForm({
//   inviteData,
//   errors,
//   inviting,
//   handleInviteChange,
//   handleInvite,
//   setInviteData,
//   onCancel,
// }) {
//   return (
//     <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10]">

//       <div className="border-b border-white/[0.07] px-6 py-5">

//         <div className="flex items-center gap-3">

//           <div
//             className="
//               flex h-10 w-10
//               items-center justify-center
//               rounded-lg
//               bg-cyan-400/[0.12]
//             "
//           >
//             <UserPlus size={20} className="text-cyan-400" />
//           </div>

//           <div>
//             <h3 className="text-[17px] font-bold">
//               Add a teammate
//             </h3>

//             <p className="mt-1 text-[12px] text-zinc-500">
//               Create an account for a new user in your organization.
//             </p>
//           </div>

//         </div>
//       </div>

//       <form onSubmit={handleInvite} className="p-6">

//         {/* EMAIL */}

//         <div className="mb-5">

//           <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//             Email address
//           </label>

//           <div className="relative">

//             <Mail
//               size={17}
//               className="
//                 absolute
//                 left-3
//                 top-1/2
//                 -translate-y-1/2
//                 text-zinc-600
//               "
//             />

//             <input
//               type="email"
//               name="email"
//               value={inviteData.email}
//               onChange={handleInviteChange}
//               placeholder="user@example.com"
//               className={`${inputClass(errors.email)} pl-10 pr-3`}
//             />
//           </div>

//           {errors.email && (
//             <p className="mt-1.5 text-[12px] text-red-500">
//               {errors.email}
//             </p>
//           )}
//         </div>

//         {/* FIRST / LAST NAME */}

//         <div className="mb-5 grid grid-cols-2 gap-4">

//           <div>
//             <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//               First name
//             </label>

//             <input
//               type="text"
//               name="firstName"
//               value={inviteData.firstName}
//               onChange={handleInviteChange}
//               placeholder="John"
//               className={`${inputClass(errors.firstName)} px-3`}
//             />

//             {errors.firstName && (
//               <p className="mt-1.5 text-[12px] text-red-500">
//                 {errors.firstName}
//               </p>
//             )}
//           </div>

//           <div>
//             <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//               Last name
//             </label>

//             <input
//               type="text"
//               name="lastName"
//               value={inviteData.lastName}
//               onChange={handleInviteChange}
//               placeholder="Doe"
//               className={`${inputClass(errors.lastName)} px-3`}
//             />

//             {errors.lastName && (
//               <p className="mt-1.5 text-[12px] text-red-500">
//                 {errors.lastName}
//               </p>
//             )}
//           </div>
//         </div>

//         {/* PHONE */}

//         <div className="mb-5 grid grid-cols-[110px_1fr] gap-4">

//           <div>
//             <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//               Country code
//             </label>

//             <input
//               type="text"
//               name="phoneCountryCode"
//               value={inviteData.phoneCountryCode}
//               onChange={handleInviteChange}
//               placeholder="+91"
//               className={`${inputClass(errors.phoneCountryCode)} px-3`}
//             />

//             {errors.phoneCountryCode && (
//               <p className="mt-1.5 text-[12px] text-red-500">
//                 {errors.phoneCountryCode}
//               </p>
//             )}
//           </div>

//           <div>
//             <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//               Phone number
//             </label>

//             <input
//               type="tel"
//               name="phoneNumber"
//               value={inviteData.phoneNumber}
//               onChange={handleInviteChange}
//               placeholder="9876543210"
//               className={`${inputClass(errors.phoneNumber)} px-3`}
//             />

//             {errors.phoneNumber && (
//               <p className="mt-1.5 text-[12px] text-red-500">
//                 {errors.phoneNumber}
//               </p>
//             )}
//           </div>
//         </div>

//         {/* PASSWORD */}

//         <div className="mb-5">

//           <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//             Temporary password
//           </label>

//           <div className="flex items-center gap-2">
//             <input
//               type="text"
//               name="password"
//               value={inviteData.password}
//               onChange={handleInviteChange}
//               className={`${inputClass(errors.password)} px-3 font-mono`}
//             />

//             <button
//               type="button"
//               title="Generate a new password"
//               onClick={() =>
//                 setInviteData((prev) => ({
//                   ...prev,
//                   password: generatePassword(),
//                 }))
//               }
//               className="
//                 flex h-[46px] w-[46px] shrink-0
//                 items-center justify-center
//                 rounded-lg
//                 border border-white/[0.08]
//                 text-zinc-400
//                 hover:text-cyan-400
//               "
//             >
//               <RefreshCw size={16} />
//             </button>
//           </div>

//           {errors.password && (
//             <p className="mt-1.5 text-[12px] text-red-500">
//               {errors.password}
//             </p>
//           )}
//         </div>

//         {/* ROLE */}

//         <div className="mb-5">

//           <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//             Role
//           </label>

//           <div className="grid grid-cols-2 gap-3">

//             {[
//               { value: "user", label: "User", hint: "Standard access" },
//               { value: "admin", label: "Admin", hint: "Full org access" },
//             ].map((option) => (
//               <button
//                 key={option.value}
//                 type="button"
//                 onClick={() =>
//                   setInviteData((prev) => ({
//                     ...prev,
//                     role: option.value,
//                   }))
//                 }
//                 className={`
//                   rounded-lg
//                   border
//                   p-4
//                   text-left
//                   transition
//                   ${
//                     inviteData.role === option.value
//                       ? "border-cyan-400/70 bg-cyan-400/[0.10]"
//                       : "border-white/[0.08] bg-[#111114] hover:border-white/[0.15]"
//                   }
//                 `}
//               >
//                 <p
//                   className={`
//                     text-[13px] font-bold
//                     ${
//                       inviteData.role === option.value
//                         ? "text-cyan-400"
//                         : "text-zinc-200"
//                     }
//                   `}
//                 >
//                   {option.label}
//                 </p>

//                 <p className="mt-1 text-[11px] text-zinc-500">
//                   {option.hint}
//                 </p>
//               </button>
//             ))}

//           </div>
//         </div>

//         <div
//           className="
//             mb-6
//             rounded-lg
//             border border-cyan-400/20
//             bg-cyan-400/[0.05]
//             px-3 py-3
//             text-[11px]
//             text-cyan-400
//           "
//         >
//           The account is created immediately. Share the temporary password
//           with the user yourself, and ask them to change it after their
//           first login.
//         </div>

//         <div className="flex justify-end gap-3">

//           <button
//             type="button"
//             onClick={onCancel}
//             className="
//               rounded-lg
//               border border-white/[0.10]
//               px-5 py-2.5
//               text-[13px]
//               font-medium
//               text-zinc-400
//               hover:bg-white/[0.05]
//             "
//           >
//             Cancel
//           </button>

//           <button
//             type="submit"
//             disabled={inviting}
//             className="
//               flex items-center gap-2
//               rounded-lg
//               bg-cyan-400
//               px-5 py-2.5
//               text-[13px]
//               font-semibold
//               text-[#041015]
//               hover:bg-cyan-300
//               disabled:cursor-not-allowed
//               disabled:opacity-60
//             "
//           >
//             {inviting ? (
//               <Loader2 size={16} className="animate-spin" />
//             ) : (
//               <UserPlus size={16} />
//             )}
//             Create user
//           </button>

//         </div>

//       </form>
//     </div>
//   );
// }




import React, { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import {
  UsersRound,
  UserPlus,
  Search,
  Mail,
  Shield,
  Loader2,
  Copy,
  RefreshCw,
} from "lucide-react";

import usersApi from "./api/usersApi";
import settingsApi from "./api/settingsApi";
import { copyText } from "./settingsUtils";

const emptyInvite = {
  email: "",
  firstName: "",
  lastName: "",
  phoneCountryCode: "+91",
  phoneNumber: "",
  password: "",
  role: "user",
};

const fullName = (user) =>
  user.full_name || `${user.first_name || ""} ${user.last_name || ""}`.trim();

/** 12-char temporary password containing letters and digits */
const generatePassword = () => {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const values = new Uint32Array(12);
  crypto.getRandomValues(values);

  let result = Array.from(values, (v) => chars[v % chars.length]).join("");

  // Guarantee at least one letter and one digit
  if (!/\d/.test(result)) result = result.slice(0, 11) + "7";
  if (!/[A-Za-z]/.test(result)) result = "k" + result.slice(1);

  return result;
};

export default function Users() {
  const [activeTab, setActiveTab] = useState("members");
  const [search, setSearch] = useState("");

  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const [inviteData, setInviteData] = useState({
    ...emptyInvite,
    password: generatePassword(),
  });
  const [errors, setErrors] = useState({});
  const [inviting, setInviting] = useState(false);

  // Credentials of the user that was just created (no email is sent by the backend)
  const [createdCredentials, setCreatedCredentials] = useState(null);

  // =========================================
  // LOAD USERS
  // =========================================

  const loadUsers = useCallback(async () => {
    try {
      const [list, me] = await Promise.all([
        usersApi.getUsers(),
        settingsApi.getProfile(),
      ]);

      setUsers(Array.isArray(list) ? list : []);
      setCurrentUser(me);
      setLoadError("");
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  // =========================================
  // INVITE INPUT CHANGE
  // =========================================

  const handleInviteChange = (e) => {
    const { name, value } = e.target;

    setInviteData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // =========================================
  // INVITE SUBMIT
  // =========================================

  const handleInvite = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (
      !inviteData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!inviteData.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    }

    if (!inviteData.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    }

    if (!/^\+?\d{1,4}$/.test(inviteData.phoneCountryCode.trim())) {
      newErrors.phoneCountryCode = "Use a code like +91.";
    }

    const digits = inviteData.phoneNumber.replace(/[\s\-()]/g, "");
    if (!/^\d{6,15}$/.test(digits)) {
      newErrors.phoneNumber = "Enter 6 to 15 digits.";
    }

    if (inviteData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    } else if (inviteData.password.length > 72) {
      newErrors.password = "Password must be 72 characters or fewer.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setInviting(true);

    try {
      const created = await usersApi.createUser({
        ...inviteData,
        phoneNumber: digits,
      });

      setUsers((prev) => [created, ...prev]);

      setCreatedCredentials({
        name: fullName(created),
        email: created.email,
        password: inviteData.password,
      });

      setInviteData({ ...emptyInvite, password: generatePassword() });
      setErrors({});
      setActiveTab("members");

      toast.success("User created successfully!");
    } catch (error) {
      if (/email/i.test(error.message)) {
        setErrors({ email: error.message });
      } else {
        toast.error(error.message);
      }
    } finally {
      setInviting(false);
    }
  };

  // =========================================
  // CHANGE ROLE / ACTIVATE / DEACTIVATE
  // =========================================

  const applyChange = async (user, changes, successMessage) => {
    setBusyId(user.id);

    try {
      const updated = await usersApi.updateUser(user.id, changes);

      setUsers((prev) =>
        prev.map((item) => (item.id === user.id ? updated : item))
      );

      toast.success(successMessage);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleRoleChange = (user, role) => {
    if (role === user.role) return;

    applyChange(user, { role }, `${fullName(user)} is now ${role}.`);
  };

  const handleToggleActive = (user) => {
    if (
      user.is_active &&
      !window.confirm(
        `Deactivate ${fullName(user)}? They will no longer be able to log in.`
      )
    ) {
      return;
    }

    applyChange(
      user,
      { is_active: !user.is_active },
      user.is_active
        ? `${fullName(user)} was deactivated.`
        : `${fullName(user)} was activated.`
    );
  };

  // =========================================
  // FILTER USERS
  // =========================================

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return users;

    return users.filter(
      (user) =>
        fullName(user).toLowerCase().includes(term) ||
        (user.email || "").toLowerCase().includes(term) ||
        (user.role || "").toLowerCase().includes(term)
    );
  }, [users, search]);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-zinc-500">
        <Loader2 size={22} className="animate-spin" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="mx-auto max-w-[800px] px-4 py-6 sm:px-7 sm:py-10">
        <div className="rounded-xl border border-red-500/30 bg-red-500/[0.05] p-5 text-[14px] text-red-400">
          {loadError}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[800px] px-4 py-6 sm:px-7 sm:py-10 text-white">

      {/* =========================================
          HEADER
      ========================================= */}

      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[22px] font-bold tracking-tight sm:text-[26px]">
            User Management
          </h2>

          <p className="mt-1 text-[14px] text-zinc-500">
            {users.length} user{users.length !== 1 ? "s" : ""} in your
            organization
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveTab("invite");
            setErrors({});
          }}
          className="
            flex items-center gap-2
            rounded-lg
            bg-cyan-400
            px-4 py-2.5
            text-[13px]
            font-semibold
            text-[#041015]
            transition
            hover:bg-cyan-300
          "
        >
          <UserPlus size={17} />
          Invite User
        </button>
      </div>

      {/* =========================================
          TABS
      ========================================= */}

      <div className="mb-6 flex rounded-xl border border-white/[0.08] bg-[#0d0d10] p-1">

        <button
          type="button"
          onClick={() => setActiveTab("members")}
          className={`
            flex flex-1
            items-center justify-center
            gap-2
            rounded-lg
            py-3
            text-[14px]
            font-semibold
            transition
            ${
              activeTab === "members"
                ? "bg-white/[0.06] text-zinc-100"
                : "text-zinc-500 hover:text-zinc-300"
            }
          `}
        >
          <UsersRound size={17} />

          Members

          <span
            className="
              flex h-5 min-w-5
              items-center justify-center
              rounded-full
              bg-cyan-400/[0.15]
              px-1.5
              text-[11px]
              text-cyan-400
            "
          >
            {users.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab("invite");
            setErrors({});
          }}
          className={`
            flex flex-1
            items-center justify-center
            gap-2
            rounded-lg
            py-3
            text-[14px]
            font-semibold
            transition
            ${
              activeTab === "invite"
                ? "bg-white/[0.06] text-zinc-100"
                : "text-zinc-500 hover:text-zinc-300"
            }
          `}
        >
          <UserPlus size={17} />

          Invite
        </button>
      </div>

      {/* =========================================
          CREDENTIALS OF NEW USER (shown once)
      ========================================= */}

      {createdCredentials && (
        <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/[0.05] p-5">
          <p className="text-[14px] font-semibold text-green-400">
            {createdCredentials.name} was added
          </p>

          <p className="mt-1 text-[12px] text-zinc-400">
            No email is sent automatically. Share these login details with
            them securely. The password will not be shown again.
          </p>

          <div className="mt-3 flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate rounded-md bg-[#171719] px-3 py-2 text-[12px] text-zinc-200">
              {createdCredentials.email} / {createdCredentials.password}
            </code>

            <button
              type="button"
              onClick={async () => {
                const ok = await copyText(
                  `Email: ${createdCredentials.email}\nPassword: ${createdCredentials.password}`
                );
                ok
                  ? toast.success("Login details copied.")
                  : toast.error("Unable to copy.");
              }}
              className="
                flex items-center gap-2
                rounded-lg
                bg-cyan-400
                px-3 py-2
                text-[12px]
                font-semibold
                text-[#041015]
                hover:bg-cyan-300
              "
            >
              <Copy size={14} />
              Copy
            </button>

            <button
              type="button"
              onClick={() => setCreatedCredentials(null)}
              className="px-2 text-[12px] text-zinc-400 hover:text-white"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* =========================================
          MEMBERS
      ========================================= */}

      {activeTab === "members" && (
        <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10]">

          <div className="flex flex-col gap-3 border-b border-white/[0.07] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">

            <div className="flex items-center gap-3">
              <h3 className="text-[18px] font-bold">
                Members &amp; Permissions
              </h3>

              <span
                className="
                  flex h-6 min-w-6
                  items-center justify-center
                  rounded-full
                  bg-white/[0.06]
                  px-2
                  text-[11px]
                  text-zinc-400
                "
              >
                {users.length}
              </span>
            </div>

            <div className="relative w-full sm:w-auto"> <Search
                size={16}
                className="
                  absolute
                  left-3
                  top-1/2
                  -translate-y-1/2
                  text-zinc-600
                "
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, or role"
                className="
                  h-[40px] w-full sm:w-[290px]
                  rounded-lg
                  border border-white/[0.08]
                  bg-[#111114]
                  pl-9 pr-3
                  text-[12px]
                  text-zinc-200
                  outline-none
                  placeholder:text-zinc-600
                  focus:border-cyan-400/50
                "
              />
            </div>
          </div>

          <div
            className="
              hidden grid-cols-[1fr_150px_130px] border-b border-white/[0.07] px-6 py-4 sm:grid
              text-[11px]
              font-semibold
              uppercase
              tracking-wide
              text-zinc-500
            "
          >
            <span>Member</span>
            <span>Role</span>
            <span className="text-right">Actions</span>
          </div>

          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => {
              const isSelf = currentUser && user.id === currentUser.id;
              const isSuperadmin = user.role === "superadmin";
              const busy = busyId === user.id;
              const name = fullName(user);

              return (
                <div
                  key={user.id}
                  className={`
                    grid grid-cols-2 items-center gap-y-3 px-4 py-4 sm:grid-cols-[1fr_150px_130px] sm:gap-y-0 sm:px-6
                    ${user.is_active ? "" : "opacity-60"}
                  `}
                >

                  {/* Member */}

                  <div className="col-span-2 flex min-w-0 items-center gap-3 sm:col-span-1">

                    <div
                      className="
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-full
                        bg-cyan-400/[0.12]
                        text-[13px]
                        font-bold
                        text-cyan-400
                      "
                    >
                      {name
                        .split(" ")
                        .filter(Boolean)
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">

                        <p className="truncate text-[14px] font-semibold">
                          {name}
                        </p>

                        {isSelf && (
                          <span
                            className="
                              rounded-full
                              bg-white/[0.06]
                              px-2 py-0.5
                              text-[9px]
                              font-semibold
                              text-zinc-400
                            "
                          >
                            You
                          </span>
                        )}

                        {!user.is_active && (
                          <span className="rounded-full bg-red-500/[0.10] px-2 py-0.5 text-[9px] font-semibold text-red-400">
                            Inactive
                          </span>
                        )}
                      </div>

                      <p className="mt-0.5 truncate text-[12px] text-zinc-500">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  {/* Role */}

                  <div>
                    {isSelf || isSuperadmin ? (
                      <span
                        className="
                          inline-flex
                          items-center gap-1
                          rounded-full
                          border border-cyan-400/40
                          bg-cyan-400/[0.08]
                          px-3 py-1
                          text-[11px]
                          font-bold
                          uppercase
                          text-cyan-400
                        "
                      >
                        <Shield size={12} />
                        {user.role}
                      </span>
                    ) : (
                      <select
                        value={user.role}
                        disabled={busy}
                        onChange={(e) =>
                          handleRoleChange(user, e.target.value)
                        }
                        className="
                          h-[34px]
                          rounded-lg
                          border border-white/[0.08]
                          bg-[#111114]
                          px-2
                          text-[12px]
                          font-semibold
                          uppercase
                          text-cyan-400
                          outline-none
                          focus:border-cyan-400/60
                          disabled:opacity-50
                        "
                      >
                        <option value="user">USER</option>
                        <option value="admin">ADMIN</option>
                      </select>
                    )}
                  </div>

                  {/* Actions */}

                  <div className="text-right">
                    {isSelf ? (
                      <span className="text-[12px] italic text-zinc-600">
                        Current user
                      </span>
                    ) : isSuperadmin ? (
                      <span className="text-[12px] italic text-zinc-600">
                        —
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleToggleActive(user)}
                        className={`
                          text-[12px]
                          disabled:opacity-50
                          ${
                            user.is_active
                              ? "text-red-400 hover:text-red-300"
                              : "text-green-400 hover:text-green-300"
                          }
                        `}
                      >
                        {busy ? (
                          <Loader2 size={14} className="inline animate-spin" />
                        ) : user.is_active ? (
                          "Deactivate"
                        ) : (
                          "Activate"
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="px-6 py-12 text-center text-sm text-zinc-500">
              No users found.
            </div>
          )}
        </div>
      )}

      {/* =========================================
          INVITE TAB
      ========================================= */}

      {activeTab === "invite" && (
        <InviteForm
          inviteData={inviteData}
          errors={errors}
          inviting={inviting}
          handleInviteChange={handleInviteChange}
          handleInvite={handleInvite}
          setInviteData={setInviteData}
          onCancel={() => {
            setErrors({});
            setActiveTab("members");
          }}
        />
      )}
    </div>
  );
}

/* =========================================
   INVITE FORM
========================================= */

const inputClass = (hasError) => `
  h-[46px]
  w-full
  rounded-lg
  border
  bg-[#111114]
  text-sm
  text-zinc-100
  outline-none
  placeholder:text-zinc-600
  ${
    hasError
      ? "border-red-500 focus:border-red-500"
      : "border-white/[0.08] focus:border-cyan-400/60"
  }
`;

function InviteForm({
  inviteData,
  errors,
  inviting,
  handleInviteChange,
  handleInvite,
  setInviteData,
  onCancel,
}) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10]">

      <div className="border-b border-white/[0.07] px-4 py-4 sm:px-6 sm:py-5">

        <div className="flex items-center gap-3">

          <div
            className="
              flex h-10 w-10
              items-center justify-center
              rounded-lg
              bg-cyan-400/[0.12]
            "
          >
            <UserPlus size={20} className="text-cyan-400" />
          </div>

          <div>
            <h3 className="text-[17px] font-bold">
              Add a teammate
            </h3>

            <p className="mt-1 text-[12px] text-zinc-500">
              Create an account for a new user in your organization.
            </p>
          </div>

        </div>
      </div>

      <form onSubmit={handleInvite} className="p-4 sm:p-6">

        {/* EMAIL */}

        <div className="mb-5">

          <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
            Email address
          </label>

          <div className="relative">

            <Mail
              size={17}
              className="
                absolute
                left-3
                top-1/2
                -translate-y-1/2
                text-zinc-600
              "
            />

            <input
              type="email"
              name="email"
              value={inviteData.email}
              onChange={handleInviteChange}
              placeholder="user@example.com"
              className={`${inputClass(errors.email)} pl-10 pr-3`}
            />
          </div>

          {errors.email && (
            <p className="mt-1.5 text-[12px] text-red-500">
              {errors.email}
            </p>
          )}
        </div>

        {/* FIRST / LAST NAME */}

        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div>
            <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
              First name
            </label>

            <input
              type="text"
              name="firstName"
              value={inviteData.firstName}
              onChange={handleInviteChange}
              placeholder="John"
              className={`${inputClass(errors.firstName)} px-3`}
            />

            {errors.firstName && (
              <p className="mt-1.5 text-[12px] text-red-500">
                {errors.firstName}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
              Last name
            </label>

            <input
              type="text"
              name="lastName"
              value={inviteData.lastName}
              onChange={handleInviteChange}
              placeholder="Doe"
              className={`${inputClass(errors.lastName)} px-3`}
            />

            {errors.lastName && (
              <p className="mt-1.5 text-[12px] text-red-500">
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

        {/* PHONE */}

        <div className="mb-5 grid grid-cols-[110px_1fr] gap-4">

          <div>
            <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
              Country code
            </label>

            <input
              type="text"
              name="phoneCountryCode"
              value={inviteData.phoneCountryCode}
              onChange={handleInviteChange}
              placeholder="+91"
              className={`${inputClass(errors.phoneCountryCode)} px-3`}
            />

            {errors.phoneCountryCode && (
              <p className="mt-1.5 text-[12px] text-red-500">
                {errors.phoneCountryCode}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
              Phone number
            </label>

            <input
              type="tel"
              name="phoneNumber"
              value={inviteData.phoneNumber}
              onChange={handleInviteChange}
              placeholder="9876543210"
              className={`${inputClass(errors.phoneNumber)} px-3`}
            />

            {errors.phoneNumber && (
              <p className="mt-1.5 text-[12px] text-red-500">
                {errors.phoneNumber}
              </p>
            )}
          </div>
        </div>

        {/* PASSWORD */}

        <div className="mb-5">

          <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
            Temporary password
          </label>

          <div className="flex items-center gap-2">
            <input
              type="text"
              name="password"
              value={inviteData.password}
              onChange={handleInviteChange}
              className={`${inputClass(errors.password)} px-3 font-mono`}
            />

            <button
              type="button"
              title="Generate a new password"
              onClick={() =>
                setInviteData((prev) => ({
                  ...prev,
                  password: generatePassword(),
                }))
              }
              className="
                flex h-[46px] w-[46px] shrink-0
                items-center justify-center
                rounded-lg
                border border-white/[0.08]
                text-zinc-400
                hover:text-cyan-400
              "
            >
              <RefreshCw size={16} />
            </button>
          </div>

          {errors.password && (
            <p className="mt-1.5 text-[12px] text-red-500">
              {errors.password}
            </p>
          )}
        </div>

        {/* ROLE */}

        <div className="mb-5">

          <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
            Role
          </label>

          <div className="grid grid-cols-2 gap-3">

            {[
              { value: "user", label: "User", hint: "Standard access" },
              { value: "admin", label: "Admin", hint: "Full org access" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  setInviteData((prev) => ({
                    ...prev,
                    role: option.value,
                  }))
                }
                className={`
                  rounded-lg
                  border
                  p-4
                  text-left
                  transition
                  ${
                    inviteData.role === option.value
                      ? "border-cyan-400/70 bg-cyan-400/[0.10]"
                      : "border-white/[0.08] bg-[#111114] hover:border-white/[0.15]"
                  }
                `}
              >
                <p
                  className={`
                    text-[13px] font-bold
                    ${
                      inviteData.role === option.value
                        ? "text-cyan-400"
                        : "text-zinc-200"
                    }
                  `}
                >
                  {option.label}
                </p>

                <p className="mt-1 text-[11px] text-zinc-500">
                  {option.hint}
                </p>
              </button>
            ))}

          </div>
        </div>

        <div
          className="
            mb-6
            rounded-lg
            border border-cyan-400/20
            bg-cyan-400/[0.05]
            px-3 py-3
            text-[11px]
            text-cyan-400
          "
        >
          The account is created immediately. Share the temporary password
          with the user yourself, and ask them to change it after their
          first login.
        </div>

        <div className="flex justify-end gap-3">

          <button
            type="button"
            onClick={onCancel}
            className="
              rounded-lg
              border border-white/[0.10]
              px-5 py-2.5
              text-[13px]
              font-medium
              text-zinc-400
              hover:bg-white/[0.05]
            "
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={inviting}
            className="
              flex items-center gap-2
              rounded-lg
              bg-cyan-400
              px-5 py-2.5
              text-[13px]
              font-semibold
              text-[#041015]
              hover:bg-cyan-300
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {inviting ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <UserPlus size={16} />
            )}
            Create user
          </button>

        </div>

      </form>
    </div>
  );
}