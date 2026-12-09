// import React, { useCallback, useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import {
//   KeyRound,
//   Eye,
//   EyeOff,
//   Shield,
//   Monitor,
//   Trash2,
//   Copy,
//   Loader2,
// } from "lucide-react";

// import settingsApi from "./api/settingsApi";
// import { getCurrentSessionId } from "./api/settingsHttp";
// import {
//   copyText,
//   describeUserAgent,
//   formatDateTime,
// } from "./settingsUtils";

// const emptyPasswords = {
//   current: "",
//   newPassword: "",
//   confirm: "",
// };

// export default function Security() {
//   // =========================
//   // PASSWORD STATE
//   // =========================

//   const [showCurrent, setShowCurrent] = useState(false);
//   const [showNew, setShowNew] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);

//   const [passwords, setPasswords] = useState(emptyPasswords);
//   const [errors, setErrors] = useState({});
//   const [changingPassword, setChangingPassword] = useState(false);

//   // =========================
//   // 2FA STATE
//   // =========================

//   const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
//   const [twoFactorLoading, setTwoFactorLoading] = useState(true);
//   const [twoFactorBusy, setTwoFactorBusy] = useState(false);

//   // setup = { qr_code, secret } while the user is enrolling
//   const [setup, setSetup] = useState(null);
//   const [verifyCode, setVerifyCode] = useState("");

//   const [showDisable, setShowDisable] = useState(false);
//   const [disablePassword, setDisablePassword] = useState("");
//   const [disableCode, setDisableCode] = useState("");

//   // =========================
//   // SESSIONS STATE
//   // =========================

//   const [sessions, setSessions] = useState([]);
//   const [sessionsLoading, setSessionsLoading] = useState(true);
//   const [sessionsError, setSessionsError] = useState("");
//   const [revokingId, setRevokingId] = useState(null);
//   const [revokingAll, setRevokingAll] = useState(false);

//   const currentSessionId = getCurrentSessionId();

//   // =========================
//   // LOADERS
//   // =========================

//   const loadTwoFactorStatus = useCallback(async () => {
//     try {
//       const data = await settingsApi.getTwoFactorStatus();
//       setTwoFactorEnabled(Boolean(data.enabled));
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setTwoFactorLoading(false);
//     }
//   }, []);

//   const loadSessions = useCallback(async () => {
//     try {
//       const data = await settingsApi.getSessions();
//       setSessions(data.items || []);
//       setSessionsError("");
//     } catch (error) {
//       setSessionsError(error.message);
//     } finally {
//       setSessionsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadTwoFactorStatus();
//     loadSessions();
//   }, [loadTwoFactorStatus, loadSessions]);

//   // =========================
//   // PASSWORD INPUT
//   // =========================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setPasswords((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     setErrors((prev) => ({
//       ...prev,
//       [name]: "",
//       ...(name === "newPassword" || name === "confirm"
//         ? { confirm: "" }
//         : {}),
//     }));
//   };

//   // =========================
//   // CHANGE PASSWORD
//   // =========================

//   const handlePasswordChange = async (e) => {
//     e.preventDefault();

//     const newErrors = {};
//     const { current, newPassword, confirm } = passwords;

//     if (!current) {
//       newErrors.current = "Current password is required.";
//     }

//     // Mirrors the backend rules in /settings/change-password
//     if (!newPassword) {
//       newErrors.newPassword = "New password is required.";
//     } else if (newPassword.length < 8) {
//       newErrors.newPassword = "Password must be at least 8 characters.";
//     } else if (newPassword.length > 128) {
//       newErrors.newPassword = "Password must be 128 characters or fewer.";
//     } else if (newPassword.trim() !== newPassword) {
//       newErrors.newPassword =
//         "Password cannot start or end with spaces.";
//     } else if (!/[A-Za-z]/.test(newPassword)) {
//       newErrors.newPassword =
//         "Password must contain at least one letter.";
//     } else if (!/\d/.test(newPassword)) {
//       newErrors.newPassword =
//         "Password must contain at least one number.";
//     } else if (newPassword === current) {
//       newErrors.newPassword =
//         "New password must be different from current password.";
//     }

//     if (!confirm) {
//       newErrors.confirm = "Please confirm your new password.";
//     } else if (newPassword !== confirm) {
//       newErrors.confirm =
//         "New password and confirm password do not match.";
//     }

//     setErrors(newErrors);

//     if (Object.keys(newErrors).length > 0) {
//       return;
//     }

//     setChangingPassword(true);

//     try {
//       await settingsApi.changePassword(current, newPassword);

//       setPasswords(emptyPasswords);
//       setErrors({});
//       toast.success("Password changed successfully!");
//     } catch (error) {
//       if (/current password/i.test(error.message)) {
//         setErrors({ current: error.message });
//       } else {
//         toast.error(error.message);
//       }
//     } finally {
//       setChangingPassword(false);
//     }
//   };

//   // =========================
//   // 2FA: START SETUP
//   // =========================

//   const handleStartSetup = async () => {
//     setTwoFactorBusy(true);

//     try {
//       const data = await settingsApi.setupTwoFactor();

//       setSetup({
//         qr_code: data.qr_code,
//         secret: data.secret,
//       });
//       setVerifyCode("");
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setTwoFactorBusy(false);
//     }
//   };

//   // =========================
//   // 2FA: VERIFY & ENABLE
//   // =========================

//   const handleVerifySetup = async (e) => {
//     e.preventDefault();

//     if (!/^\d{6}$/.test(verifyCode)) {
//       toast.error("Enter the 6-digit code from your authenticator app.");
//       return;
//     }

//     setTwoFactorBusy(true);

//     try {
//       await settingsApi.verifyTwoFactor(verifyCode);

//       setTwoFactorEnabled(true);
//       setSetup(null);
//       setVerifyCode("");
//       toast.success("Two-factor authentication enabled!");
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setTwoFactorBusy(false);
//     }
//   };

//   // =========================
//   // 2FA: DISABLE
//   // =========================

//   const handleDisable = async (e) => {
//     e.preventDefault();

//     if (!disablePassword) {
//       toast.error("Enter your current password.");
//       return;
//     }

//     if (!/^\d{6}$/.test(disableCode)) {
//       toast.error("Enter the 6-digit code from your authenticator app.");
//       return;
//     }

//     setTwoFactorBusy(true);

//     try {
//       await settingsApi.disableTwoFactor(disablePassword, disableCode);

//       setTwoFactorEnabled(false);
//       setShowDisable(false);
//       setDisablePassword("");
//       setDisableCode("");
//       toast.success("Two-factor authentication disabled.");
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setTwoFactorBusy(false);
//     }
//   };

//   // =========================
//   // REVOKE SESSION
//   // =========================

//   const handleRevoke = async (id) => {
//     setRevokingId(id);

//     try {
//       await settingsApi.revokeSession(id);
//       setSessions((prev) => prev.filter((item) => item.id !== id));
//       toast.success("Session revoked.");
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setRevokingId(null);
//     }
//   };

//   // =========================
//   // REVOKE ALL OTHER SESSIONS
//   // =========================

//   const handleRevokeAll = async () => {
//     if (
//       !window.confirm(
//         "Sign out of all other devices? This device will stay signed in."
//       )
//     ) {
//       return;
//     }

//     setRevokingAll(true);

//     try {
//       const data = await settingsApi.revokeOtherSessions();
//       toast.success(
//         data.revoked_count
//           ? `Revoked ${data.revoked_count} other session${
//               data.revoked_count !== 1 ? "s" : ""
//             }.`
//           : "No other sessions to revoke."
//       );
//       await loadSessions();
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setRevokingAll(false);
//     }
//   };

//   const otherSessionsCount = sessions.filter(
//     (item) => item.id !== currentSessionId
//   ).length;

//   return (
//     <div className="mx-auto max-w-[800px] px-7 py-10 text-white">

//       {/* =========================================
//           SECURITY HEADER
//       ========================================= */}

//       <div className="mb-7">
//         <h2 className="text-[26px] font-bold tracking-tight">
//           Security
//         </h2>

//         <p className="mt-1 text-[14px] text-zinc-500">
//           Manage your password, 2FA, and active sessions.
//         </p>
//       </div>

//       {/* =========================================
//           CHANGE PASSWORD
//       ========================================= */}

//       <div className="mb-6 rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6">

//         <div className="mb-6 flex items-center gap-3">
//           <KeyRound size={20} className="text-cyan-400" />

//           <h3 className="text-[17px] font-bold">
//             Change Password
//           </h3>
//         </div>

//         <form onSubmit={handlePasswordChange}>

//           <PasswordInput
//             label="Current Password"
//             name="current"
//             value={passwords.current}
//             onChange={handleChange}
//             showPassword={showCurrent}
//             setShowPassword={setShowCurrent}
//             error={errors.current}
//             autoComplete="current-password"
//           />

//           <PasswordInput
//             label="New Password"
//             name="newPassword"
//             value={passwords.newPassword}
//             onChange={handleChange}
//             showPassword={showNew}
//             setShowPassword={setShowNew}
//             error={errors.newPassword}
//             autoComplete="new-password"
//           />

//           <PasswordInput
//             label="Confirm New Password"
//             name="confirm"
//             value={passwords.confirm}
//             onChange={handleChange}
//             showPassword={showConfirm}
//             setShowPassword={setShowConfirm}
//             error={errors.confirm}
//             autoComplete="new-password"
//           />

//           <p className="-mt-2 mb-4 text-[12px] text-zinc-600">
//             At least 8 characters, with at least one letter and one number.
//           </p>

//           <button
//             type="submit"
//             disabled={changingPassword}
//             className="
//               mt-1
//               flex h-[54px] w-full
//               items-center justify-center gap-2
//               rounded-lg
//               bg-cyan-400
//               text-[15px]
//               font-semibold
//               text-[#041015]
//               transition
//               hover:bg-cyan-300
//               disabled:cursor-not-allowed
//               disabled:opacity-60
//             "
//           >
//             {changingPassword && (
//               <Loader2 size={17} className="animate-spin" />
//             )}
//             {changingPassword ? "Changing..." : "Change Password"}
//           </button>

//         </form>
//       </div>

//       {/* =========================================
//           TWO FACTOR AUTHENTICATION
//       ========================================= */}

//       <div className="mb-6 rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6">

//         <div className="flex items-start justify-between">

//           <div className="flex items-start gap-4">

//             <div
//               className="
//                 flex h-10 w-10 shrink-0
//                 items-center justify-center
//                 rounded-lg
//                 bg-white/[0.05]
//               "
//             >
//               <Shield size={21} className="text-zinc-400" />
//             </div>

//             <div>
//               <h3 className="text-[17px] font-bold">
//                 Two-Factor Authentication
//               </h3>

//               <p className="mt-1 text-[13px] text-zinc-500">
//                 Add an extra layer of security.
//               </p>
//             </div>

//           </div>

//           <span
//             className={`
//               rounded-full
//               px-3 py-1
//               text-[11px]
//               font-semibold
//               ${
//                 twoFactorEnabled
//                   ? "bg-green-500/[0.10] text-green-400"
//                   : "bg-white/[0.08] text-zinc-400"
//               }
//             `}
//           >
//             {twoFactorLoading
//               ? "..."
//               : twoFactorEnabled
//               ? "Enabled"
//               : "Disabled"}
//           </span>

//         </div>

//         {/* ---------- NOT ENABLED, NOT ENROLLING ---------- */}

//         {!twoFactorLoading && !twoFactorEnabled && !setup && (
//           <button
//             type="button"
//             onClick={handleStartSetup}
//             disabled={twoFactorBusy}
//             className="
//               mt-7
//               flex items-center gap-2
//               rounded-lg
//               bg-cyan-400
//               px-5 py-2.5
//               text-[14px]
//               font-semibold
//               text-[#041015]
//               transition
//               hover:bg-cyan-300
//               disabled:cursor-not-allowed
//               disabled:opacity-60
//             "
//           >
//             {twoFactorBusy ? (
//               <Loader2 size={17} className="animate-spin" />
//             ) : (
//               <Shield size={17} />
//             )}
//             Enable 2FA
//           </button>
//         )}

//         {/* ---------- ENROLLING: QR + VERIFY ---------- */}

//         {!twoFactorEnabled && setup && (
//           <form
//             onSubmit={handleVerifySetup}
//             className="mt-6 rounded-lg border border-white/[0.06] bg-[#111114] p-5"
//           >
//             <p className="mb-4 text-[13px] text-zinc-400">
//               Scan this QR code with Google Authenticator, Authy, or any
//               TOTP app, then enter the 6-digit code it shows.
//             </p>

//             <div className="flex flex-wrap items-start gap-5">

//               {setup.qr_code && (
//                 <img
//                   src={setup.qr_code}
//                   alt="2FA QR code"
//                   className="h-[160px] w-[160px] rounded-lg bg-white p-2"
//                 />
//               )}

//               <div className="min-w-0 flex-1">

//                 <p className="mb-1 text-[12px] font-semibold text-zinc-400">
//                   Can&apos;t scan? Enter this key manually
//                 </p>

//                 <div className="mb-4 flex items-center gap-2">
//                   <code className="truncate rounded-md bg-[#171719] px-3 py-2 text-[12px] text-zinc-300">
//                     {setup.secret}
//                   </code>

//                   <button
//                     type="button"
//                     onClick={async () => {
//                       const ok = await copyText(setup.secret);
//                       ok
//                         ? toast.success("Secret key copied.")
//                         : toast.error("Unable to copy.");
//                     }}
//                     className="text-zinc-500 hover:text-cyan-400"
//                   >
//                     <Copy size={16} />
//                   </button>
//                 </div>

//                 <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//                   6-digit code
//                 </label>

//                 <input
//                   type="text"
//                   inputMode="numeric"
//                   autoComplete="one-time-code"
//                   maxLength={6}
//                   value={verifyCode}
//                   onChange={(e) =>
//                     setVerifyCode(e.target.value.replace(/\D/g, ""))
//                   }
//                   placeholder="123456"
//                   className="
//                     h-[46px] w-full max-w-[220px]
//                     rounded-lg
//                     border border-white/[0.09]
//                     bg-[#171719]
//                     px-3
//                     text-[14px]
//                     tracking-[0.3em]
//                     text-zinc-100
//                     outline-none
//                     placeholder:tracking-normal
//                     placeholder:text-zinc-600
//                     focus:border-cyan-400/60
//                   "
//                 />

//               </div>
//             </div>

//             <div className="mt-5 flex items-center gap-4">
//               <button
//                 type="submit"
//                 disabled={twoFactorBusy}
//                 className="
//                   flex items-center gap-2
//                   rounded-lg
//                   bg-cyan-400
//                   px-5 py-2.5
//                   text-[13px]
//                   font-semibold
//                   text-[#041015]
//                   transition
//                   hover:bg-cyan-300
//                   disabled:cursor-not-allowed
//                   disabled:opacity-60
//                 "
//               >
//                 {twoFactorBusy && (
//                   <Loader2 size={15} className="animate-spin" />
//                 )}
//                 Verify &amp; Enable
//               </button>

//               <button
//                 type="button"
//                 onClick={() => {
//                   setSetup(null);
//                   setVerifyCode("");
//                 }}
//                 className="text-[13px] font-medium text-zinc-400 transition hover:text-white"
//               >
//                 Cancel
//               </button>
//             </div>
//           </form>
//         )}

//         {/* ---------- ENABLED ---------- */}

//         {twoFactorEnabled && !showDisable && (
//           <button
//             type="button"
//             onClick={() => setShowDisable(true)}
//             className="
//               mt-7
//               flex items-center gap-2
//               rounded-lg
//               border border-red-500/40
//               px-5 py-2.5
//               text-[14px]
//               font-semibold
//               text-red-400
//               transition
//               hover:bg-red-500/[0.10]
//             "
//           >
//             <Shield size={17} />
//             Disable 2FA
//           </button>
//         )}

//         {twoFactorEnabled && showDisable && (
//           <form
//             onSubmit={handleDisable}
//             className="mt-6 rounded-lg border border-white/[0.06] bg-[#111114] p-5"
//           >
//             <p className="mb-4 text-[13px] text-zinc-400">
//               Confirm your password and a current authenticator code to turn
//               off two-factor authentication.
//             </p>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//                   Current password
//                 </label>

//                 <input
//                   type="password"
//                   autoComplete="current-password"
//                   value={disablePassword}
//                   onChange={(e) => setDisablePassword(e.target.value)}
//                   className="
//                     h-[46px] w-full
//                     rounded-lg
//                     border border-white/[0.09]
//                     bg-[#171719]
//                     px-3
//                     text-[14px]
//                     text-zinc-100
//                     outline-none
//                     focus:border-cyan-400/60
//                   "
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
//                   6-digit code
//                 </label>

//                 <input
//                   type="text"
//                   inputMode="numeric"
//                   autoComplete="one-time-code"
//                   maxLength={6}
//                   value={disableCode}
//                   onChange={(e) =>
//                     setDisableCode(e.target.value.replace(/\D/g, ""))
//                   }
//                   placeholder="123456"
//                   className="
//                     h-[46px] w-full
//                     rounded-lg
//                     border border-white/[0.09]
//                     bg-[#171719]
//                     px-3
//                     text-[14px]
//                     tracking-[0.3em]
//                     text-zinc-100
//                     outline-none
//                     placeholder:tracking-normal
//                     placeholder:text-zinc-600
//                     focus:border-cyan-400/60
//                   "
//                 />
//               </div>
//             </div>

//             <div className="mt-5 flex items-center gap-4">
//               <button
//                 type="submit"
//                 disabled={twoFactorBusy}
//                 className="
//                   flex items-center gap-2
//                   rounded-lg
//                   bg-red-500
//                   px-5 py-2.5
//                   text-[13px]
//                   font-semibold
//                   text-white
//                   transition
//                   hover:bg-red-400
//                   disabled:cursor-not-allowed
//                   disabled:opacity-60
//                 "
//               >
//                 {twoFactorBusy && (
//                   <Loader2 size={15} className="animate-spin" />
//                 )}
//                 Disable 2FA
//               </button>

//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowDisable(false);
//                   setDisablePassword("");
//                   setDisableCode("");
//                 }}
//                 className="text-[13px] font-medium text-zinc-400 transition hover:text-white"
//               >
//                 Cancel
//               </button>
//             </div>
//           </form>
//         )}

//       </div>

//       {/* =========================================
//           ACTIVE SESSIONS
//       ========================================= */}

//       <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6">

//         <div className="mb-6 flex items-start justify-between">

//           <div>
//             <h3 className="text-[17px] font-bold">
//               Active Sessions
//             </h3>

//             <p className="mt-1 text-[13px] text-zinc-500">
//               Review and revoke access from other devices.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleRevokeAll}
//             disabled={revokingAll || otherSessionsCount === 0}
//             className="
//               flex items-center gap-2
//               rounded-lg
//               border border-red-500/40
//               px-4 py-2
//               text-[13px]
//               font-medium
//               text-red-400
//               transition
//               hover:bg-red-500/[0.10]
//               disabled:cursor-not-allowed
//               disabled:opacity-40
//             "
//           >
//             {revokingAll ? (
//               <Loader2 size={16} className="animate-spin" />
//             ) : (
//               <Trash2 size={16} />
//             )}
//             Revoke All
//           </button>

//         </div>

//         {sessionsLoading ? (
//           <div className="flex justify-center py-8 text-zinc-500">
//             <Loader2 size={20} className="animate-spin" />
//           </div>
//         ) : sessionsError ? (
//           <p className="text-[13px] text-red-400">{sessionsError}</p>
//         ) : sessions.length === 0 ? (
//           <p className="py-6 text-center text-[13px] text-zinc-500">
//             No active sessions.
//           </p>
//         ) : (
//           <div className="space-y-3">

//             {sessions.map((session) => {
//               const isCurrent = session.id === currentSessionId;

//               return (
//                 <div
//                   key={session.id}
//                   className="
//                     flex items-center
//                     justify-between
//                     rounded-lg
//                     border border-white/[0.05]
//                     bg-[#171719]
//                     px-6 py-4
//                   "
//                 >

//                   <div className="flex items-center gap-4">

//                     <Monitor size={20} className="text-zinc-400" />

//                     <div>
//                       <div className="flex items-center gap-2">
//                         <p className="text-[14px] font-semibold">
//                           {describeUserAgent(session.user_agent)}
//                         </p>

//                         {isCurrent && (
//                           <span className="rounded-full bg-cyan-400/[0.12] px-2 py-0.5 text-[10px] font-semibold text-cyan-400">
//                             This device
//                           </span>
//                         )}
//                       </div>

//                       <p className="mt-1 text-[12px] text-zinc-500">
//                         {session.ip_address || "Unknown IP"} · Last active{" "}
//                         {formatDateTime(session.last_seen_at)}
//                       </p>
//                     </div>

//                   </div>

//                   {!isCurrent && (
//                     <button
//                       type="button"
//                       onClick={() => handleRevoke(session.id)}
//                       disabled={revokingId === session.id}
//                       className="
//                         flex items-center gap-2
//                         rounded-lg
//                         border border-red-500/40
//                         px-4 py-2
//                         text-[13px]
//                         font-medium
//                         text-red-400
//                         transition
//                         hover:bg-red-500/[0.10]
//                         disabled:cursor-not-allowed
//                         disabled:opacity-50
//                       "
//                     >
//                       {revokingId === session.id ? (
//                         <Loader2 size={15} className="animate-spin" />
//                       ) : (
//                         <Trash2 size={15} />
//                       )}
//                       Revoke
//                     </button>
//                   )}

//                 </div>
//               );
//             })}

//           </div>
//         )}

//       </div>

//     </div>
//   );
// }

// /* =========================================
//    PASSWORD INPUT COMPONENT
// ========================================= */

// function PasswordInput({
//   label,
//   name,
//   value,
//   onChange,
//   showPassword,
//   setShowPassword,
//   error,
//   autoComplete,
// }) {
//   return (
//     <div className="mb-5">

//       <label className="mb-2 block text-[13px] font-semibold text-zinc-400">
//         {label}
//       </label>

//       <div className="relative">

//         <input
//           type={showPassword ? "text" : "password"}
//           name={name}
//           value={value}
//           onChange={onChange}
//           autoComplete={autoComplete}
//           className={`
//             h-[52px]
//             w-full
//             rounded-lg
//             border
//             bg-[#111114]
//             px-4
//             pr-12
//             text-zinc-100
//             outline-none
//             transition
//             ${
//               error
//                 ? "border-red-500 focus:border-red-500"
//                 : "border-white/[0.09] focus:border-cyan-400/60"
//             }
//           `}
//         />

//         <button
//           type="button"
//           onClick={() => setShowPassword((prev) => !prev)}
//           className="
//             absolute
//             right-4
//             top-1/2
//             -translate-y-1/2
//             text-zinc-500
//             transition
//             hover:text-zinc-200
//           "
//         >
//           {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
//         </button>

//       </div>

//       {error && (
//         <p className="mt-1.5 text-[12px] text-red-500">
//           {error}
//         </p>
//       )}

//     </div>
//   );
// }




import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  KeyRound,
  Eye,
  EyeOff,
  Shield,
  Monitor,
  Trash2,
  Copy,
  Loader2,
} from "lucide-react";

import settingsApi from "./api/settingsApi";
import { getCurrentSessionId } from "./api/settingsHttp";
import {
  copyText,
  describeUserAgent,
  formatDateTime,
} from "./settingsUtils";

const emptyPasswords = {
  current: "",
  newPassword: "",
  confirm: "",
};

export default function Security() {
  // =========================
  // PASSWORD STATE
  // =========================

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [passwords, setPasswords] = useState(emptyPasswords);
  const [errors, setErrors] = useState({});
  const [changingPassword, setChangingPassword] = useState(false);

  // =========================
  // 2FA STATE
  // =========================

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [twoFactorLoading, setTwoFactorLoading] = useState(true);
  const [twoFactorBusy, setTwoFactorBusy] = useState(false);

  // setup = { qr_code, secret } while the user is enrolling
  const [setup, setSetup] = useState(null);
  const [verifyCode, setVerifyCode] = useState("");

  const [showDisable, setShowDisable] = useState(false);
  const [disablePassword, setDisablePassword] = useState("");
  const [disableCode, setDisableCode] = useState("");

  // =========================
  // SESSIONS STATE
  // =========================

  const [sessions, setSessions] = useState([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const [sessionsError, setSessionsError] = useState("");
  const [revokingId, setRevokingId] = useState(null);
  const [revokingAll, setRevokingAll] = useState(false);

  const currentSessionId = getCurrentSessionId();

  // =========================
  // LOADERS
  // =========================

  const loadTwoFactorStatus = useCallback(async () => {
    try {
      const data = await settingsApi.getTwoFactorStatus();
      setTwoFactorEnabled(Boolean(data.enabled));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setTwoFactorLoading(false);
    }
  }, []);

  const loadSessions = useCallback(async () => {
    try {
      const data = await settingsApi.getSessions();
      setSessions(data.items || []);
      setSessionsError("");
    } catch (error) {
      setSessionsError(error.message);
    } finally {
      setSessionsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTwoFactorStatus();
    loadSessions();
  }, [loadTwoFactorStatus, loadSessions]);

  // =========================
  // PASSWORD INPUT
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPasswords((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      ...(name === "newPassword" || name === "confirm"
        ? { confirm: "" }
        : {}),
    }));
  };

  // =========================
  // CHANGE PASSWORD
  // =========================

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    const newErrors = {};
    const { current, newPassword, confirm } = passwords;

    if (!current) {
      newErrors.current = "Current password is required.";
    }

    // Mirrors the backend rules in /settings/change-password
    if (!newPassword) {
      newErrors.newPassword = "New password is required.";
    } else if (newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters.";
    } else if (newPassword.length > 128) {
      newErrors.newPassword = "Password must be 128 characters or fewer.";
    } else if (newPassword.trim() !== newPassword) {
      newErrors.newPassword =
        "Password cannot start or end with spaces.";
    } else if (!/[A-Za-z]/.test(newPassword)) {
      newErrors.newPassword =
        "Password must contain at least one letter.";
    } else if (!/\d/.test(newPassword)) {
      newErrors.newPassword =
        "Password must contain at least one number.";
    } else if (newPassword === current) {
      newErrors.newPassword =
        "New password must be different from current password.";
    }

    if (!confirm) {
      newErrors.confirm = "Please confirm your new password.";
    } else if (newPassword !== confirm) {
      newErrors.confirm =
        "New password and confirm password do not match.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setChangingPassword(true);

    try {
      await settingsApi.changePassword(current, newPassword);

      setPasswords(emptyPasswords);
      setErrors({});
      toast.success("Password changed successfully!");
    } catch (error) {
      if (/current password/i.test(error.message)) {
        setErrors({ current: error.message });
      } else {
        toast.error(error.message);
      }
    } finally {
      setChangingPassword(false);
    }
  };

  // =========================
  // 2FA: START SETUP
  // =========================

  const handleStartSetup = async () => {
    setTwoFactorBusy(true);

    try {
      const data = await settingsApi.setupTwoFactor();

      setSetup({
        qr_code: data.qr_code,
        secret: data.secret,
      });
      setVerifyCode("");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setTwoFactorBusy(false);
    }
  };

  // =========================
  // 2FA: VERIFY & ENABLE
  // =========================

  const handleVerifySetup = async (e) => {
    e.preventDefault();

    if (!/^\d{6}$/.test(verifyCode)) {
      toast.error("Enter the 6-digit code from your authenticator app.");
      return;
    }

    setTwoFactorBusy(true);

    try {
      await settingsApi.verifyTwoFactor(verifyCode);

      setTwoFactorEnabled(true);
      setSetup(null);
      setVerifyCode("");
      toast.success("Two-factor authentication enabled!");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setTwoFactorBusy(false);
    }
  };

  // =========================
  // 2FA: DISABLE
  // =========================

  const handleDisable = async (e) => {
    e.preventDefault();

    if (!disablePassword) {
      toast.error("Enter your current password.");
      return;
    }

    if (!/^\d{6}$/.test(disableCode)) {
      toast.error("Enter the 6-digit code from your authenticator app.");
      return;
    }

    setTwoFactorBusy(true);

    try {
      await settingsApi.disableTwoFactor(disablePassword, disableCode);

      setTwoFactorEnabled(false);
      setShowDisable(false);
      setDisablePassword("");
      setDisableCode("");
      toast.success("Two-factor authentication disabled.");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setTwoFactorBusy(false);
    }
  };

  // =========================
  // REVOKE SESSION
  // =========================

  const handleRevoke = async (id) => {
    setRevokingId(id);

    try {
      await settingsApi.revokeSession(id);
      setSessions((prev) => prev.filter((item) => item.id !== id));
      toast.success("Session revoked.");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setRevokingId(null);
    }
  };

  // =========================
  // REVOKE ALL OTHER SESSIONS
  // =========================

  const handleRevokeAll = async () => {
    if (
      !window.confirm(
        "Sign out of all other devices? This device will stay signed in."
      )
    ) {
      return;
    }

    setRevokingAll(true);

    try {
      const data = await settingsApi.revokeOtherSessions();
      toast.success(
        data.revoked_count
          ? `Revoked ${data.revoked_count} other session${
              data.revoked_count !== 1 ? "s" : ""
            }.`
          : "No other sessions to revoke."
      );
      await loadSessions();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setRevokingAll(false);
    }
  };

  const otherSessionsCount = sessions.filter(
    (item) => item.id !== currentSessionId
  ).length;

  return (
    <div className="mx-auto max-w-[800px] px-4 py-6 sm:px-7 sm:py-10 text-white">

      {/* =========================================
          SECURITY HEADER
      ========================================= */}

      <div className="mb-7">
        <h2 className="text-[22px] font-bold tracking-tight sm:text-[26px]">
          Security
        </h2>

        <p className="mt-1 text-[14px] text-zinc-500">
          Manage your password, 2FA, and active sessions.
        </p>
      </div>

      {/* =========================================
          CHANGE PASSWORD
      ========================================= */}

      <div className="mb-6 rounded-xl border border-white/[0.08] bg-[#0d0d10] p-4 sm:p-6">

        <div className="mb-6 flex items-center gap-3">
          <KeyRound size={20} className="text-cyan-400" />

          <h3 className="text-[17px] font-bold">
            Change Password
          </h3>
        </div>

        <form onSubmit={handlePasswordChange}>

          <PasswordInput
            label="Current Password"
            name="current"
            value={passwords.current}
            onChange={handleChange}
            showPassword={showCurrent}
            setShowPassword={setShowCurrent}
            error={errors.current}
            autoComplete="current-password"
          />

          <PasswordInput
            label="New Password"
            name="newPassword"
            value={passwords.newPassword}
            onChange={handleChange}
            showPassword={showNew}
            setShowPassword={setShowNew}
            error={errors.newPassword}
            autoComplete="new-password"
          />

          <PasswordInput
            label="Confirm New Password"
            name="confirm"
            value={passwords.confirm}
            onChange={handleChange}
            showPassword={showConfirm}
            setShowPassword={setShowConfirm}
            error={errors.confirm}
            autoComplete="new-password"
          />

          <p className="-mt-2 mb-4 text-[12px] text-zinc-600">
            At least 8 characters, with at least one letter and one number.
          </p>

          <button
            type="submit"
            disabled={changingPassword}
            className="
              mt-1
              flex h-[54px] w-full
              items-center justify-center gap-2
              rounded-lg
              bg-cyan-400
              text-[15px]
              font-semibold
              text-[#041015]
              transition
              hover:bg-cyan-300
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {changingPassword && (
              <Loader2 size={17} className="animate-spin" />
            )}
            {changingPassword ? "Changing..." : "Change Password"}
          </button>

        </form>
      </div>

      {/* =========================================
          TWO FACTOR AUTHENTICATION
      ========================================= */}

      <div className="mb-6 rounded-xl border border-white/[0.08] bg-[#0d0d10] p-4 sm:p-6">

        <div className="flex items-start justify-between gap-3">

          <div className="flex items-start gap-4">

            <div
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-lg
                bg-white/[0.05]
              "
            >
              <Shield size={21} className="text-zinc-400" />
            </div>

            <div>
              <h3 className="text-[17px] font-bold">
                Two-Factor Authentication
              </h3>

              <p className="mt-1 text-[13px] text-zinc-500">
                Add an extra layer of security.
              </p>
            </div>

          </div>

          <span
            className={`
              shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold
              ${
                twoFactorEnabled
                  ? "bg-green-500/[0.10] text-green-400"
                  : "bg-white/[0.08] text-zinc-400"
              }
            `}
          >
            {twoFactorLoading
              ? "..."
              : twoFactorEnabled
              ? "Enabled"
              : "Disabled"}
          </span>

        </div>

        {/* ---------- NOT ENABLED, NOT ENROLLING ---------- */}

        {!twoFactorLoading && !twoFactorEnabled && !setup && (
          <button
            type="button"
            onClick={handleStartSetup}
            disabled={twoFactorBusy}
            className="
              mt-7
              flex items-center gap-2
              rounded-lg
              bg-cyan-400
              px-5 py-2.5
              text-[14px]
              font-semibold
              text-[#041015]
              transition
              hover:bg-cyan-300
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {twoFactorBusy ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <Shield size={17} />
            )}
            Enable 2FA
          </button>
        )}

        {/* ---------- ENROLLING: QR + VERIFY ---------- */}

        {!twoFactorEnabled && setup && (
          <form
            onSubmit={handleVerifySetup}
            className="mt-6 rounded-lg border border-white/[0.06] bg-[#111114] p-4 sm:p-5"
          >
            <p className="mb-4 text-[13px] text-zinc-400">
              Scan this QR code with Google Authenticator, Authy, or any
              TOTP app, then enter the 6-digit code it shows.
            </p>

            <div className="flex flex-wrap items-start gap-5">

              {setup.qr_code && (
                <img
                  src={setup.qr_code}
                  alt="2FA QR code"
                  className="h-[160px] w-[160px] rounded-lg bg-white p-2"
                />
              )}

              <div className="min-w-0 flex-1">

                <p className="mb-1 text-[12px] font-semibold text-zinc-400">
                  Can&apos;t scan? Enter this key manually
                </p>

                <div className="mb-4 flex items-center gap-2">
                  <code className="min-w-0 truncate rounded-md bg-[#171719] px-3 py-2 text-[12px] text-zinc-300">
                    {setup.secret}
                  </code>

                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyText(setup.secret);
                      ok
                        ? toast.success("Secret key copied.")
                        : toast.error("Unable to copy.");
                    }}
                    className="text-zinc-500 hover:text-cyan-400"
                  >
                    <Copy size={16} />
                  </button>
                </div>

                <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
                  6-digit code
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={verifyCode}
                  onChange={(e) =>
                    setVerifyCode(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="123456"
                  className="
                    h-[46px] w-full max-w-[220px]
                    rounded-lg
                    border border-white/[0.09]
                    bg-[#171719]
                    px-3
                    text-[14px]
                    tracking-[0.3em]
                    text-zinc-100
                    outline-none
                    placeholder:tracking-normal
                    placeholder:text-zinc-600
                    focus:border-cyan-400/60
                  "
                />

              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={twoFactorBusy}
                className="
                  flex items-center gap-2
                  rounded-lg
                  bg-cyan-400
                  px-5 py-2.5
                  text-[13px]
                  font-semibold
                  text-[#041015]
                  transition
                  hover:bg-cyan-300
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {twoFactorBusy && (
                  <Loader2 size={15} className="animate-spin" />
                )}
                Verify &amp; Enable
              </button>

              <button
                type="button"
                onClick={() => {
                  setSetup(null);
                  setVerifyCode("");
                }}
                className="text-[13px] font-medium text-zinc-400 transition hover:text-white"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* ---------- ENABLED ---------- */}

        {twoFactorEnabled && !showDisable && (
          <button
            type="button"
            onClick={() => setShowDisable(true)}
            className="
              mt-7
              flex items-center gap-2
              rounded-lg
              border border-red-500/40
              px-5 py-2.5
              text-[14px]
              font-semibold
              text-red-400
              transition
              hover:bg-red-500/[0.10]
            "
          >
            <Shield size={17} />
            Disable 2FA
          </button>
        )}

        {twoFactorEnabled && showDisable && (
          <form
            onSubmit={handleDisable}
            className="mt-6 rounded-lg border border-white/[0.06] bg-[#111114] p-4 sm:p-5"
          >
            <p className="mb-4 text-[13px] text-zinc-400">
              Confirm your password and a current authenticator code to turn
              off two-factor authentication.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
                  Current password
                </label>

                <input
                  type="password"
                  autoComplete="current-password"
                  value={disablePassword}
                  onChange={(e) => setDisablePassword(e.target.value)}
                  className="
                    h-[46px] w-full
                    rounded-lg
                    border border-white/[0.09]
                    bg-[#171719]
                    px-3
                    text-[14px]
                    text-zinc-100
                    outline-none
                    focus:border-cyan-400/60
                  "
                />
              </div>

              <div>
                <label className="mb-2 block text-[12px] font-semibold text-zinc-400">
                  6-digit code
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={disableCode}
                  onChange={(e) =>
                    setDisableCode(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="123456"
                  className="
                    h-[46px] w-full
                    rounded-lg
                    border border-white/[0.09]
                    bg-[#171719]
                    px-3
                    text-[14px]
                    tracking-[0.3em]
                    text-zinc-100
                    outline-none
                    placeholder:tracking-normal
                    placeholder:text-zinc-600
                    focus:border-cyan-400/60
                  "
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={twoFactorBusy}
                className="
                  flex items-center gap-2
                  rounded-lg
                  bg-red-500
                  px-5 py-2.5
                  text-[13px]
                  font-semibold
                  text-white
                  transition
                  hover:bg-red-400
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {twoFactorBusy && (
                  <Loader2 size={15} className="animate-spin" />
                )}
                Disable 2FA
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowDisable(false);
                  setDisablePassword("");
                  setDisableCode("");
                }}
                className="text-[13px] font-medium text-zinc-400 transition hover:text-white"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

      </div>

      {/* =========================================
          ACTIVE SESSIONS
      ========================================= */}

      <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-4 sm:p-6">

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

          <div>
            <h3 className="text-[17px] font-bold">
              Active Sessions
            </h3>

            <p className="mt-1 text-[13px] text-zinc-500">
              Review and revoke access from other devices.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRevokeAll}
            disabled={revokingAll || otherSessionsCount === 0}
            className="
              flex items-center gap-2
              rounded-lg
              border border-red-500/40
              px-4 py-2
              text-[13px]
              font-medium
              text-red-400
              transition
              hover:bg-red-500/[0.10]
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
          >
            {revokingAll ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Trash2 size={16} />
            )}
            Revoke All
          </button>

        </div>

        {sessionsLoading ? (
          <div className="flex justify-center py-8 text-zinc-500">
            <Loader2 size={20} className="animate-spin" />
          </div>
        ) : sessionsError ? (
          <p className="text-[13px] text-red-400">{sessionsError}</p>
        ) : sessions.length === 0 ? (
          <p className="py-6 text-center text-[13px] text-zinc-500">
            No active sessions.
          </p>
        ) : (
          <div className="space-y-3">

            {sessions.map((session) => {
              const isCurrent = session.id === currentSessionId;

              return (
                <div
                  key={session.id}
                  className="
                    flex flex-col gap-3 rounded-lg border border-white/[0.05] bg-[#171719] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6
                  "
                >

                  <div className="flex min-w-0 items-center gap-4"> <Monitor size={20} className="shrink-0 text-zinc-400" /> <div className="min-w-0"> <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[14px] font-semibold">
                          {describeUserAgent(session.user_agent)}
                        </p>

                        {isCurrent && (
                          <span className="rounded-full bg-cyan-400/[0.12] px-2 py-0.5 text-[10px] font-semibold text-cyan-400">
                            This device
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-[12px] text-zinc-500">
                        {session.ip_address || "Unknown IP"} · Last active{" "}
                        {formatDateTime(session.last_seen_at)}
                      </p>
                    </div>

                  </div>

                  {!isCurrent && (
                    <button
                      type="button"
                      onClick={() => handleRevoke(session.id)}
                      disabled={revokingId === session.id}
                      className="
                        flex items-center gap-2
                        rounded-lg
                        border border-red-500/40
                        px-4 py-2
                        text-[13px]
                        font-medium
                        text-red-400
                        transition
                        hover:bg-red-500/[0.10]
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                      "
                    >
                      {revokingId === session.id ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                      Revoke
                    </button>
                  )}

                </div>
              );
            })}

          </div>
        )}

      </div>

    </div>
  );
}

/* =========================================
   PASSWORD INPUT COMPONENT
========================================= */

function PasswordInput({
  label,
  name,
  value,
  onChange,
  showPassword,
  setShowPassword,
  error,
  autoComplete,
}) {
  return (
    <div className="mb-5">

      <label className="mb-2 block text-[13px] font-semibold text-zinc-400">
        {label}
      </label>

      <div className="relative">

        <input
          type={showPassword ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          className={`
            h-[52px]
            w-full
            rounded-lg
            border
            bg-[#111114]
            px-4
            pr-12
            text-zinc-100
            outline-none
            transition
            ${
              error
                ? "border-red-500 focus:border-red-500"
                : "border-white/[0.09] focus:border-cyan-400/60"
            }
          `}
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            text-zinc-500
            transition
            hover:text-zinc-200
          "
        >
          {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>

      </div>

      {error && (
        <p className="mt-1.5 text-[12px] text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}