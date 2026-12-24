

// import React, {
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";

// import {
//   Bell,
//   Plus,
//   Search,
//   Copy,
//   Check,
//   Info,
//   HelpCircle,
//   RefreshCw,
//   Trash2,
//   Filter,
//   Zap,
//   Sun,
//   Moon,
//   AlertTriangle,
//   Sparkles,
//   Compass,
//   X,
//   Coins,
//   History,
//   Download,
//   Menu,
// } from "lucide-react";

// import { useLocation, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import billingApi from "../pages/admin/billing/billingApi";
// import { normalizeRole } from "../utils/permissionModules";

// // ============================================================
// // SMALL HELPERS
// // ============================================================

// const emit = (name, detail) => () =>
//   window.dispatchEvent(new CustomEvent(name, { detail }));

// const lsGet = (key) => {
//   try {
//     return localStorage.getItem(key);
//   } catch {
//     return null;
//   }
// };

// const lsSet = (key, value) => {
//   try {
//     localStorage.setItem(key, value);
//   } catch {
//     // Ignore storage errors
//   }
// };

// const readStoredObject = (key) => {
//   try {
//     const value = localStorage.getItem(key);
//     return value ? JSON.parse(value) : null;
//   } catch {
//     return null;
//   }
// };

// // ============================================================
// // AUTHENTICATED USER
// // ============================================================

// function getAuthContext() {
//   const auth = readStoredObject("JeevaAI_auth") || {};
//   const authUser = auth.user || {};

//   const savedUser = readStoredObject("JeevaAI_user") || {};
//   const legacyUser = readStoredObject("user") || {};

//   const user = {
//     ...legacyUser,
//     ...savedUser,
//     ...authUser,
//   };

//   const role = normalizeRole(
//     auth.role || user.role || user.user_role
//   );

//   const fullName =
//     user.full_name ||
//     user.name ||
//     [user.first_name, user.last_name]
//       .filter(Boolean)
//       .join(" ") ||
//     user.email ||
//     "Guest User";

//   const organization =
//     user.organization_name ||
//     user.organization ||
//     user.organizationName ||
//     auth.organization ||
//     user.company ||
//     user.companyName ||
//     "JeevaAI";

//   // Do not assume client_id is a workspace ID.
//   // Use only an explicitly supplied workspace_id.
//   const workspaceId =
//     user.workspace_id ||
//     auth.workspace_id ||
//     null;

//   return {
//     user: {
//       ...user,
//       name: fullName,
//       role,
//       organization,
//     },
//     role,
//     organization,
//     workspaceId,
//   };
// }

// function useAuthenticatedUser() {
//   const [authContext, setAuthContext] = useState(() =>
//     getAuthContext()
//   );

//   useEffect(() => {
//     const updateAuth = () => {
//       setAuthContext(getAuthContext());
//     };

//     window.addEventListener("storage", updateAuth);
//     window.addEventListener("auth-updated", updateAuth);
//     window.addEventListener("JeevaAI-auth-changed", updateAuth);

//     return () => {
//       window.removeEventListener("storage", updateAuth);
//       window.removeEventListener("auth-updated", updateAuth);
//       window.removeEventListener(
//         "JeevaAI-auth-changed",
//         updateAuth
//       );
//     };
//   }, []);

//   return authContext;
// }

// // ============================================================
// // META COUNTS
// // ============================================================

// /*
// Pages can publish counts like:

// window.__agentsMeta = { total: 1 };

// window.dispatchEvent(
//   new CustomEvent("agents-meta", {
//     detail: { total: 1 }
//   })
// );
// */

// function useMeta(key) {
//   const globalKey = `__${key}Meta`;

//   const [meta, setMeta] = useState(
//     () =>
//       (typeof window !== "undefined" && window[globalKey]) || {}
//   );

//   useEffect(() => {
//     const onMeta = (event) => {
//       setMeta({
//         ...(event.detail || window[globalKey] || {}),
//       });
//     };

//     window.addEventListener(`${key}-meta`, onMeta);

//     return () => {
//       window.removeEventListener(`${key}-meta`, onMeta);
//     };
//   }, [key, globalKey]);

//   return meta;
// }

// const countText = (total, singular, plural, fallback) => {
//   if (typeof total !== "number") return fallback;

//   return `${total} ${total === 1 ? singular : plural}`;
// };

// // ============================================================
// // ROUTE CONFIG
// // ============================================================

// function useRouteConfig(meta, role) {
//   const { pathname: raw } = useLocation();

//   const pathname =
//     raw.length > 1 ? raw.replace(/\/+$/, "") : raw;

//   const isSuperadmin = role === "superadmin";
//   const isAdmin = role === "admin";
//   const isUser = role === "user";

//   const isDashboard =
//     pathname === "/dashboard" ||
//     pathname === "/superadmin/dashboard" ||
//     pathname === "/admin/dashboard" ||
//     pathname === "/user/dashboard";

//   const dashboardTitles = {
//     superadmin: "Superadmin Dashboard",
//     admin: "Admin Dashboard",
//     user: "Dashboard",
//   };

//   const base = {
//     title: "Dashboard",
//     subtitle: "Overview of your voice AI platform",
//     search: true,
//     action: null,
//     tour: null,
//     nudge: false,
//     askDot: false,
//     kind: "default",
//   };

//   // ==========================================================
//   // DASHBOARDS
//   // ==========================================================

//   if (isDashboard) {
//     return {
//       ...base,
//       title: dashboardTitles[role] || "Dashboard",
//       subtitle:
//         isSuperadmin
//           ? "Monitor and manage the entire Ravan AI platform"
//           : isAdmin
//           ? "Manage your organization and voice AI operations"
//           : "Your voice AI workspace overview",
//       action: isAdmin ? "new-agent" : null,
//     };
//   }

//   // ==========================================================
//   // SUPERADMIN MODULES
//   // ==========================================================

//   if (isSuperadmin) {
//     // Organizations
//     if (
//       pathname === "/superadmin/organizations" ||
//       pathname.startsWith("/superadmin/organizations/")
//     ) {
//       const isDetail =
//         pathname !== "/superadmin/organizations";

//       return {
//         ...base,
//         title: isDetail
//           ? "Organization Details"
//           : "Organizations",
//         subtitle: isDetail
//           ? "View organization information and account activity"
//           : "Manage all organizations registered on the platform",
//         search: true,
//         action: null,
//         kind: isDetail ? "organization-detail" : "organizations",
//       };
//     }

//     // Platform Users
//     if (
//       pathname === "/superadmin/users" ||
//       pathname.startsWith("/superadmin/users/")
//     ) {
//       const isDetail = pathname !== "/superadmin/users";

//       return {
//         ...base,
//         title: isDetail ? "User Details" : "Platform Users",
//         subtitle: isDetail
//           ? "Review platform user information and permissions"
//           : "Manage users and their platform access",
//         search: true,
//         action: null,
//         kind: isDetail ? "user-detail" : "platform-users",
//       };
//     }

//     // Credits
//     if (pathname === "/superadmin/credits") {
//       return {
//         ...base,
//         title: "Credits",
//         subtitle:
//           "Manage organization credits, balances and usage",
//         search: false,
//         action: null,
//         kind: "platform-credits",
//       };
//     }

//     // Transactions
//     if (pathname === "/superadmin/transactions") {
//       return {
//         ...base,
//         title: "Transactions",
//         subtitle:
//           "Monitor credit transactions across organizations",
//         search: false,
//         action: null,
//         kind: "platform-transactions",
//       };
//     }

//     // Platform Analytics
//     if (
//       pathname === "/superadmin/analytics" ||
//       pathname.startsWith("/superadmin/analytics/")
//     ) {
//       return {
//         ...base,
//         title: "Platform Analytics",
//         subtitle:
//           "Analyze platform performance and organization activity",
//         search: false,
//         action: null,
//         kind: "platform-analytics",
//       };
//     }

//     // Audit Logs
//     if (pathname === "/superadmin/audit-logs") {
//       return {
//         ...base,
//         title: "Audit Logs",
//         subtitle:
//           "Monitor administrative actions and platform activity",
//         search: false,
//         action: null,
//         kind: "audit-logs",
//       };
//     }

//     // Superadmin Profile
//     if (
//       pathname === "/superadmin/profile" ||
//       pathname === "/profile"
//     ) {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your Superadmin account information",
//         search: false,
//         action: null,
//         kind: "superadmin-profile",
//       };
//     }

//     // Superadmin Settings
//     if (pathname === "/superadmin/settings") {
//       return {
//         ...base,
//         title: "Platform Settings",
//         subtitle: "Manage platform-level settings",
//         search: false,
//         action: null,
//         kind: "platform-settings",
//       };
//     }
//   }

//   // ==========================================================
//   // ADMIN MODULES
//   // ==========================================================

//   if (isAdmin) {
//     // Organization
//     if (
//       pathname === "/organization" ||
//       pathname === "/admin/organization" ||
//       pathname === "/admin/organizations"
//     ) {
//       return {
//         ...base,
//         title: "Organization",
//         subtitle:
//           "Manage your organization profile and configuration",
//         search: false,
//         action: null,
//         kind: "organization",
//       };
//     }

//     // Users
//     if (
//       pathname === "/users" ||
//       pathname === "/admin/users"
//     ) {
//       return {
//         ...base,
//         title: "Users",
//         subtitle:
//           "Manage organization users and their access permissions",
//         search: true,
//         action: null,
//         kind: "users",
//       };
//     }

//     // Agents
//     if (pathname === "/agents") {
//       return {
//         ...base,
//         title: "Agents",
//         subtitle: countText(
//           meta.agents.total,
//           "total agent",
//           "total agents",
//           "Manage your voice AI agents"
//         ),
//         search: true,
//         action: "new-agent",
//         kind: "agents",
//       };
//     }

//     if (
//       pathname === "/agents/create" ||
//       pathname === "/agents/new"
//     ) {
//       return {
//         ...base,
//         title: "Create Agent",
//         subtitle: "Build a new AI assistant",
//         search: false,
//         action: null,
//         kind: "agent-create",
//       };
//     }

//     if (pathname.startsWith("/agents/")) {
//       return {
//         ...base,
//         title: "Agent Details",
//         subtitle: "View and manage your AI agent",
//         search: false,
//         action: null,
//         kind: "agent-detail",
//       };
//     }

//     // Knowledge Base
//     if (pathname === "/knowledge-base") {
//       return {
//         ...base,
//         title: "Knowledge Base",
//         subtitle: countText(
//           meta.kb.total,
//           "knowledge base",
//           "knowledge bases",
//           "Manage your knowledge bases and sources"
//         ),
//         search: true,
//         action: "kb-create",
//         kind: "kb-list",
//       };
//     }

//     if (pathname.startsWith("/knowledge-base/")) {
//       return {
//         ...base,
//         title:
//           meta.kb.name ||
//           pathname.split("/").filter(Boolean)[1] ||
//           "Knowledge Base",
//         subtitle: "Manage knowledge base sources and settings",
//         search: false,
//         action: "kb-detail",
//         kind: "kb-detail",
//       };
//     }

//     // Functions
//     if (
//       pathname === "/functions" ||
//       pathname.startsWith("/functions/")
//     ) {
//       return {
//         ...base,
//         title: "Functions",
//         subtitle:
//           "Manage custom functions and agent capabilities",
//         search: true,
//         action: null,
//         kind: "functions",
//       };
//     }

//     // Inbound
//     if (
//       pathname === "/inbound" ||
//       pathname === "/inbound-calls"
//     ) {
//       return {
//         ...base,
//         title: "Inbound Calls",
//         subtitle:
//           "Manage inbound call routing and dispatch rules",
//         search: false,
//         action: null,
//         kind: "inbound",
//       };
//     }

//     // Outbound / Campaigns
//     if (
//       pathname === "/outbound" ||
//       pathname === "/campaigns"
//     ) {
//       return {
//         ...base,
//         title:
//           pathname === "/outbound" ? "Outbound" : "Campaigns",
//         subtitle: countText(
//           meta.campaigns.total,
//           "total campaign",
//           "total campaigns",
//           "Manage your outbound campaigns"
//         ),
//         search: true,
//         action: "new-campaign",
//         kind: "campaigns",
//       };
//     }

//     if (
//       pathname === "/outbound/new" ||
//       pathname === "/campaigns/new"
//     ) {
//       return {
//         ...base,
//         title: "New Campaign",
//         subtitle: "Create a new outbound campaign",
//         search: false,
//         action: null,
//         kind: "campaign-create",
//       };
//     }

//     if (
//       pathname.startsWith("/outbound/") ||
//       pathname.startsWith("/campaigns/")
//     ) {
//       return {
//         ...base,
//         title: "Campaign Details",
//         subtitle: "View and manage your campaign",
//         search: false,
//         action: null,
//         kind: "campaign-detail",
//       };
//     }

//     // Contacts
//     if (pathname === "/contacts") {
//       return {
//         ...base,
//         title: "Contacts",
//         subtitle:
//           "Manage your global contact list and campaign assignments",
//         search: false,
//         action: null,
//         nudge: true,
//         askDot: true,
//         kind: "contacts",
//       };
//     }

//     // Calls
//     if (
//       pathname === "/calls" ||
//       pathname === "/call-sessions"
//     ) {
//       return {
//         ...base,
//         title: "All Calls History",
//         subtitle: countText(
//           meta.calls.total,
//           "call total",
//           "calls total",
//           "Review call logs and recordings"
//         ),
//         search: true,
//         action: "calls",
//         tour: "Call history",
//         kind: "calls",
//       };
//     }

//     // Integrations
//     if (
//       pathname === "/integrations" ||
//       pathname.startsWith("/integrations/")
//     ) {
//       return {
//         ...base,
//         title: "Integrations",
//         subtitle:
//           "Connect and manage external tools that power your agents",
//         search: false,
//         action: null,
//         tour: "Integrations",
//         askDot: true,
//         kind: "integrations",
//       };
//     }

//     // Phone Numbers
//     if (
//       pathname === "/phone-numbers" ||
//       pathname === "/phone-number"
//     ) {
//       return {
//         ...base,
//         title: "Phone Numbers",
//         subtitle:
//           "Connect a provider, buy numbers, and route calls to AI agents",
//         search: false,
//         action: null,
//         tour: "Phone numbers",
//         askDot: true,
//         kind: "phone-numbers",
//       };
//     }

//     // Analytics
//     if (
//       pathname === "/analytics" ||
//       pathname.startsWith("/analytics/")
//     ) {
//       return {
//         ...base,
//         title: "Analytics",
//         subtitle:
//           "Track calls, performance, usage and agent activity",
//         search: false,
//         action: null,
//         kind: "analytics",
//       };
//     }

//     // Billing
//     if (pathname === "/billing") {
//       return {
//         ...base,
//         title: "Billing & Credits",
//         subtitle:
//           "Manage your organization's credits, plan and usage",
//         search: false,
//         action: null,
//         askDot: true,
//         kind: "billing",
//       };
//     }

//     // Webhooks
//     if (
//       pathname === "/webhooks" ||
//       pathname.startsWith("/webhooks/")
//     ) {
//       return {
//         ...base,
//         title: "Webhooks",
//         subtitle:
//           "Configure and manage webhook integrations",
//         search: true,
//         action: null,
//         kind: "webhooks",
//       };
//     }

//     // API Keys
//     if (
//       pathname === "/api-keys" ||
//       pathname.startsWith("/api-keys/")
//     ) {
//       return {
//         ...base,
//         title: "API Keys",
//         subtitle:
//           "Manage API credentials and access",
//         search: false,
//         action: null,
//         kind: "api-keys",
//       };
//     }

//     // Admin Profile
//     if (pathname === "/profile") {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your personal account information",
//         search: false,
//         action: null,
//         kind: "admin-profile",
//       };
//     }

//     // Admin Settings
//     if (pathname === "/settings") {
//       return {
//         ...base,
//         title: "Settings",
//         subtitle: "Manage your account preferences",
//         search: false,
//         action: null,
//         kind: "settings",
//       };
//     }
//   }

//   // ==========================================================
//   // USER MODULES
//   // ==========================================================

//   if (isUser) {
//     if (pathname === "/profile") {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your personal account information",
//         search: false,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-agents" ||
//       pathname === "/user/agents"
//     ) {
//       return {
//         ...base,
//         title: "My Agents",
//         subtitle: "View your available AI agents",
//         search: true,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-campaigns" ||
//       pathname === "/user/campaigns"
//     ) {
//       return {
//         ...base,
//         title: "My Campaigns",
//         subtitle: "View your campaign activity",
//         search: true,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-calls" ||
//       pathname === "/user/calls"
//     ) {
//       return {
//         ...base,
//         title: "My Calls",
//         subtitle: "Review your call history",
//         search: true,
//         action: null,
//       };
//     }
//   }

//   // ==========================================================
//   // SHARED FALLBACK ROUTES
//   // ==========================================================

//   if (pathname === "/settings") {
//     return {
//       ...base,
//       title: "Settings",
//       subtitle: "Manage your account preferences",
//       search: false,
//       action: null,
//     };
//   }

//   if (
//     pathname === "/self-learning" ||
//     pathname.startsWith("/self-learning/")
//   ) {
//     return {
//       ...base,
//       title: "Self Learning",
//       subtitle: "Review AI learning suggestions from call feedback",
//       search: false,
//       action: null,
//     };
//   }

//   if (pathname === "/profile") {
//     return {
//       ...base,
//       title: "Profile",
//       subtitle: "Manage your profile information",
//       search: false,
//       action: null,
//     };
//   }

//   return base;
// }

// // ============================================================
// // SHARED STYLES
// // ============================================================

// const outlineBtn =
//   "inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-black/10 bg-white px-3 text-[13px] font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/5";

// const primaryBtn =
//   "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-400 px-5 max-sm:px-3 text-[14px] font-semibold text-slate-950 shadow-[0_0_0_1px_rgba(34,211,238,0.25)] transition hover:bg-cyan-300";

// const iconBtn =
//   "relative flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-black/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100";

// const Dot = () => (
//   <span className="absolute right-1 top-1 h-[7px] w-[7px] rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
// );

// // ============================================================
// // TOUR POPOVER
// // ============================================================

// function TourPopover({ name, onLater, onStart }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -6 }}
//       transition={{ duration: 0.18 }}
//       className="absolute right-3 top-[calc(100%+10px)] z-50 w-[320px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-4 shadow-2xl sm:right-6 dark:bg-[#15161A]"
//     >
//       <span className="absolute -top-1.5 right-14 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[150px] dark:bg-[#15161A]" />

//       <button
//         type="button"
//         aria-label="Close"
//         onClick={onLater}
//         className="absolute right-3 top-3 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
//       >
//         <X size={15} />
//       </button>

//       <div className="flex gap-3">
//         <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-500">
//           <Compass size={16} />
//         </div>

//         <div className="min-w-0 pr-4">
//           <p className="text-[14px] font-bold text-zinc-900 dark:text-zinc-50">
//             New to {name}?
//           </p>

//           <p className="mt-1.5 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//             A step-by-step tour shows how this page works, from
//             start to finish. Look for Guide me buttons for the
//             details of each part.
//           </p>
//         </div>
//       </div>

//       <div className="mt-4 flex items-center justify-end gap-2">
//         <button
//           type="button"
//           onClick={onLater}
//           className="rounded-lg px-3 py-1.5 text-[12px] font-medium text-zinc-500 transition hover:text-zinc-800 dark:hover:text-zinc-200"
//         >
//           Later
//         </button>

//         <button
//           type="button"
//           onClick={onStart}
//           className="rounded-lg bg-cyan-400 px-3.5 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
//         >
//           Start the tour
//         </button>
//       </div>
//     </motion.div>
//   );
// }

// // ============================================================
// // NUDGE POPOVER
// // ============================================================

// function NudgePopover({ onClose, onYes }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -6 }}
//       transition={{ duration: 0.18 }}
//       className="absolute right-3 top-[calc(100%+6px)] z-50 w-[250px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-3.5 shadow-2xl sm:right-[250px] dark:bg-[#15161A]"
//     >
//       <span className="absolute -top-1.5 right-8 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[70px] dark:bg-[#15161A]" />

//       <button
//         type="button"
//         aria-label="Close"
//         onClick={onClose}
//         className="absolute right-2.5 top-2.5 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
//       >
//         <X size={14} />
//       </button>

//       <p className="pr-5 text-[13px] font-medium leading-snug text-zinc-800 dark:text-zinc-100">
//         No contacts yet — want help importing a list?
//       </p>

//       <button
//         type="button"
//         onClick={onYes}
//         className="mt-3 rounded-lg bg-cyan-400 px-3 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
//       >
//         Yes, help me
//       </button>
//     </motion.div>
//   );
// }

// // ============================================================
// // HEADER
// // ============================================================

// export default function Header({
//   onThemeToggle,
//   theme,
//   credits = null,
//   workspaceId,
//   onMenuClick,
// }) {
//   // ==========================================================
//   // AUTH
//   // ==========================================================

//   const authContext = useAuthenticatedUser();

//   const user = authContext.user;
//   const role = authContext.role;

//   const currentWorkspaceId =
//     workspaceId || authContext.workspaceId || null;

//   // ==========================================================
//   // META
//   // ==========================================================

//   const meta = {
//     agents: useMeta("agents"),
//     kb: useMeta("kb"),
//     campaigns: useMeta("campaigns"),
//     calls: useMeta("calls"),
//   };

//   const cfg = useRouteConfig(meta, role);

//   const { pathname } = useLocation();
//   const navigate = useNavigate();

//   // ==========================================================
//   // CREDIT BALANCE
//   // ==========================================================

//   const [headerCredits, setHeaderCredits] = useState(
//     Number.isFinite(Number(credits)) ? Number(credits) : null
//   );

//   useEffect(() => {
//     let isMounted = true;

//     const fetchCreditBalance = async () => {
//       // The Admin balance endpoint resolves the logged-in
//       // user's organization automatically.
//       if (role !== "admin") {
//         if (isMounted && Number.isFinite(Number(credits))) {
//           setHeaderCredits(Number(credits));
//         }
//         return;
//       }

//       try {
//         const response = await billingApi.getBalance();

//         const data =
//           response && response.data
//             ? response.data
//             : response;

//         if (
//           isMounted &&
//           data &&
//           data.credit_balance !== undefined &&
//           data.credit_balance !== null
//         ) {
//           setHeaderCredits(Number(data.credit_balance));
//         }
//       } catch (error) {
//         console.error(
//           "Failed to fetch header credit balance:",
//           error
//         );
//       }
//     };

//     fetchCreditBalance();

//     return () => {
//       isMounted = false;
//     };
//   }, [pathname, role, credits]);

//   const [copied, setCopied] = useState(false);

//   // ==========================================================
//   // SEARCH
//   // ==========================================================

//   const [searchOpen, setSearchOpen] = useState(false);
//   const [query, setQuery] = useState("");

//   const searchRef = useRef(null);

//   useEffect(() => {
//     setSearchOpen(false);
//     setQuery("");
//   }, [pathname]);

//   useEffect(() => {
//     if (searchOpen) {
//       searchRef.current?.focus();
//     }
//   }, [searchOpen]);

//   useEffect(() => {
//     const onKey = (event) => {
//       if (
//         (event.metaKey || event.ctrlKey) &&
//         event.key.toLowerCase() === "k" &&
//         cfg.search
//       ) {
//         event.preventDefault();
//         setSearchOpen((previous) => !previous);
//       }
//     };

//     window.addEventListener("keydown", onKey);

//     return () => {
//       window.removeEventListener("keydown", onKey);
//     };
//   }, [cfg.search]);

//   // ==========================================================
//   // TOUR + NUDGE
//   // ==========================================================

//   const [pillDismissed, setPillDismissed] = useState(
//     () => lsGet("Jeeva_tour_pill_dismissed") === "1"
//   );

//   const tourKey = `Jeeva_tour_seen:${pathname}`;
//   const nudgeKey = `Jeeva_nudge_seen:${pathname}`;

//   const [tourOpen, setTourOpen] = useState(false);
//   const [nudgeOpen, setNudgeOpen] = useState(false);

//   useEffect(() => {
//     setTourOpen(
//       !!cfg.tour && lsGet(tourKey) !== "1"
//     );

//     setNudgeOpen(
//       cfg.nudge && lsGet(nudgeKey) !== "1"
//     );
//   }, [
//     pathname,
//     cfg.tour,
//     cfg.nudge,
//     tourKey,
//     nudgeKey,
//   ]);

//   const closeTour = () => {
//     lsSet(tourKey, "1");
//     setTourOpen(false);
//   };

//   const startTour = useCallback(() => {
//     lsSet(tourKey, "1");
//     setTourOpen(false);

//     window.dispatchEvent(
//       new CustomEvent("start-tour", {
//         detail: { path: pathname },
//       })
//     );
//   }, [tourKey, pathname]);

//   const closeNudge = () => {
//     lsSet(nudgeKey, "1");
//     setNudgeOpen(false);
//   };

//   const dismissPill = (event) => {
//     event.stopPropagation();

//     lsSet("Jeeva_tour_pill_dismissed", "1");
//     setPillDismissed(true);
//   };

//   const showTourPill =
//     !pillDismissed && !tourOpen;

//   // ==========================================================
//   // NOTIFICATIONS
//   // ==========================================================

//   // Real notifications will be connected after the backend
//   // notification endpoints are confirmed.
//   const [notifications, setNotifications] = useState([]);

//   const [notificationOpen, setNotificationOpen] =
//     useState(false);

//   const notificationRef = useRef(null);

//   const unreadCount = notifications.filter(
//     (notification) => !notification.read
//   ).length;

//   const markAllRead = () => {
//     setNotifications((previous) =>
//       previous.map((notification) => ({
//         ...notification,
//         read: true,
//       }))
//     );
//   };

//   const clearAllNotifications = () => {
//     setNotifications([]);
//   };

//   const markNotificationRead = (id) => {
//     setNotifications((previous) =>
//       previous.map((notification) =>
//         notification.id === id
//           ? { ...notification, read: true }
//           : notification
//       )
//     );
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         notificationRef.current &&
//         !notificationRef.current.contains(event.target)
//       ) {
//         setNotificationOpen(false);
//       }
//     };

//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         setNotificationOpen(false);
//         setSearchOpen(false);
//       }
//     };

//     document.addEventListener(
//       "mousedown",
//       handleClickOutside
//     );

//     document.addEventListener(
//       "keydown",
//       handleEscape
//     );

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleClickOutside
//       );

//       document.removeEventListener(
//         "keydown",
//         handleEscape
//       );
//     };
//   }, []);

//   // ==========================================================
//   // COPY WORKSPACE ID
//   // ==========================================================

//   const handleCopyWorkspaceId = async () => {
//     if (!currentWorkspaceId) return;

//     try {
//       if (!navigator.clipboard?.writeText) {
//         throw new Error("Clipboard is not available");
//       }

//       await navigator.clipboard.writeText(
//         String(currentWorkspaceId)
//       );

//       setCopied(true);

//       window.setTimeout(() => {
//         setCopied(false);
//       }, 1400);
//     } catch (error) {
//       console.error("Unable to copy workspace ID:", error);
//     }
//   };

//   // ==========================================================
//   // PAGE ACTIONS
//   // ==========================================================

//   const renderAction = (mobileRow = false) => {
//     const labelCls = mobileRow ? "" : "hidden sm:inline";
//     const lgLabelCls = mobileRow ? "" : "hidden lg:inline";
//     const clearCacheHide = mobileRow ? "" : "max-sm:hidden";
//     switch (cfg.action) {
//       case "new-agent":
//         return (
//           <button
//             type="button"
//             onClick={() => navigate("/agents/create")}
//             aria-label="New Agent"
//             className={primaryBtn}
//           >
//             <Plus size={16} strokeWidth={2.4} />
//             <span className={labelCls}>
//               New Agent
//             </span>
//           </button>
//         );

//       case "new-campaign":
//         return (
//           <button
//             type="button"
//             onClick={() => navigate("/outbound/new")}
//             aria-label="New Campaign"
//             className={primaryBtn}
//           >
//             <Plus size={16} strokeWidth={2.4} />
//             <span className={labelCls}>
//               New Campaign
//             </span>
//           </button>
//         );

//       case "kb-create":
//         return (
//           <>
//             <button
//               type="button"
//               aria-label="Guide"
//               onClick={startTour}
//               className={`${iconBtn} !text-cyan-500`}
//             >
//               <Compass size={16} />
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-create")}
//               aria-label="Create Knowledge Base"
//               className={primaryBtn}
//             >
//               <Plus size={16} strokeWidth={2.4} />
//               <span className={labelCls}>
//                 Create Knowledge Base
//               </span>
//             </button>
//           </>
//         );

//       case "kb-detail":
//         return (
//           <div className="flex items-center gap-1.5 sm:gap-2">
//             <button
//               type="button"
//               onClick={emit("kb-refresh")}
//               aria-label="Refresh"
//               className={outlineBtn}
//             >
//               <RefreshCw size={14} />
//               <span className={lgLabelCls}>
//                 Refresh
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-clear-cache")}
//               aria-label="Clear cache"
//               className={`${outlineBtn} ${clearCacheHide}`}
//             >
//               <Zap size={14} />
//               <span className={lgLabelCls}>
//                 Clear cache
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-exclusions")}
//               className={`hidden xl:inline-flex ${outlineBtn}`}
//             >
//               <Filter size={14} />
//               <span>Exclusions</span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-delete")}
//               className={`hidden lg:inline-flex ${outlineBtn} hover:!border-red-200 hover:!bg-red-50 hover:!text-red-500 dark:hover:!border-red-500/30 dark:hover:!bg-red-500/10 dark:hover:!text-red-400`}
//             >
//               <Trash2 size={14} />
//               <span>Delete</span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-add-source")}
//               aria-label="Add Source"
//               className={`${primaryBtn} !h-9 !px-3 sm:!px-4 !text-[13px]`}
//             >
//               <Plus size={15} strokeWidth={2.6} />
//               <span className={labelCls}>Add Source</span>
//             </button>
//           </div>
//         );

//       case "calls":
//         return (
//           <div className="flex items-center gap-1.5 sm:gap-2">
//             <button
//               type="button"
//               onClick={emit("calls-refresh")}
//               aria-label="Refresh"
//               className={outlineBtn}
//             >
//               <RefreshCw size={14} />
//               <span className={lgLabelCls}>
//                 Refresh
//               </span>
//             </button>

//             <button
//               type="button"
//               aria-label="History"
//               onClick={emit("calls-history")}
//               className={`${outlineBtn} !px-2.5`}
//             >
//               <History size={15} />
//             </button>

//             <button
//               type="button"
//               aria-label="Guide"
//               onClick={startTour}
//               className={`${iconBtn} !text-cyan-500`}
//             >
//               <Compass size={16} />
//             </button>

//             {/* <button
//               type="button"
//               onClick={emit("calls-export")}
//               className={outlineBtn}
//             >
//               <Download size={14} />
//               <span className={lgLabelCls}>
//                 Export
//               </span>
//             </button> */}
//           </div>
//         );

//       default:
//         return null;
//     }
//   };

//   // ==========================================================
//   // JSX
//   // ==========================================================

//   return (
//     <>
//     <motion.header
//       initial={{ y: -18, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{
//         duration: 0.45,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className="sticky top-0 z-30 border-b border-black/10 bg-white/95 antialiased backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#080a0d]/95"
//     >
//       <div className="flex min-h-[56px] items-center justify-between gap-2 px-3 sm:min-h-[72px] sm:gap-4 sm:px-6">
//       {/* LEFT: MENU BUTTON (mobile) + TITLE + SUBTITLE */}

//       <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none sm:shrink-0">
//         <button
//           type="button"
//           onClick={onMenuClick}
//           aria-label="Open menu"
//           className={`${iconBtn} shrink-0 lg:hidden`}
//         >
//           <Menu size={20} />
//         </button>

//         <div className="min-w-0 flex-1 sm:flex-none">
//           <motion.h2
//             key={cfg.title}
//             initial={{ opacity: 0, y: 5 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.22 }}
//             className="flex min-w-0 items-center gap-2 text-[16px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
//           >
//             <span
//               className="max-w-full truncate sm:max-w-[280px]"
//               title={cfg.title}
//             >
//               {cfg.title}
//             </span>

//             <Info
//               size={14}
//               strokeWidth={2}
//               className="hidden shrink-0 text-zinc-400 sm:block dark:text-zinc-500"
//             />
//           </motion.h2>

//           <motion.div
//             key={`${cfg.title}-${cfg.subtitle}`}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.08 }}
//             className="mt-1 hidden items-center gap-2 text-[12px] text-zinc-600 sm:flex dark:text-zinc-400"
//           >
//             {cfg.subtitle && (
//               <>
//                 <span className="hidden sm:inline">
//                   {cfg.subtitle}
//                 </span>

//                 {currentWorkspaceId && (
//                   <span className="hidden text-zinc-400 sm:inline">
//                     ·
//                   </span>
//                 )}
//               </>
//             )}

//             <span className="max-w-[110px] truncate font-mono text-[11px] font-medium tracking-tight text-zinc-500 sm:max-w-none">
//               # {currentWorkspaceId || "Workspace ID unavailable"}
//             </span>

//             {currentWorkspaceId && (
//               <button
//                 type="button"
//                 aria-label="Copy workspace ID"
//                 onClick={handleCopyWorkspaceId}
//                 className="shrink-0 rounded p-0.5 text-zinc-400 transition-colors hover:bg-black/5 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-zinc-200"
//               >
//                 {copied ? (
//                   <Check
//                     size={11}
//                     className="text-emerald-500"
//                     strokeWidth={3}
//                   />
//                 ) : (
//                   <Copy size={11} />
//                 )}
//               </button>
//             )}
//           </motion.div>
//         </div>
//       </div>

//       {/* RIGHT */}

//       <div className="flex shrink-0 items-center justify-end gap-1 sm:min-w-0 sm:flex-1 sm:gap-2.5">
//         {/* SEARCH */}

//         {cfg.search && (
//           <AnimatePresence initial={false} mode="wait">
//             {searchOpen ? (
//               <motion.div
//                 key="search-open"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.15 }}
//                 className="fixed inset-x-3 top-3 z-50 flex h-11 items-center gap-2 rounded-lg border border-cyan-500/40 bg-white px-3 shadow-xl ring-2 ring-cyan-500/15 md:static md:inset-auto md:z-auto md:h-9 md:w-60 md:overflow-hidden md:shadow-none dark:bg-[#0D0F12]"
//               >
//                 <Search
//                   size={15}
//                   className="shrink-0 text-zinc-400"
//                 />

//                 <input
//                   ref={searchRef}
//                   value={query}
//                   onChange={(event) =>
//                     setQuery(event.target.value)
//                   }
//                   onKeyDown={(event) => {
//                     if (event.key === "Enter") {
//                       window.dispatchEvent(
//                         new CustomEvent("global-search", {
//                           detail: { query },
//                         })
//                       );
//                     }
//                   }}
//                   placeholder="Search..."
//                   aria-label="Search"
//                   className="min-w-0 flex-1 bg-transparent text-base font-medium text-zinc-800 outline-none placeholder:text-zinc-400 md:text-[13px] dark:text-zinc-100"
//                 />

//                 <kbd className="hidden rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-500 md:inline dark:border-white/10 dark:bg-white/5">
//                   Esc
//                 </kbd>

//                 <button
//                   type="button"
//                   aria-label="Close search"
//                   onClick={() => setSearchOpen(false)}
//                   className="shrink-0 text-zinc-400 md:hidden"
//                 >
//                   <X size={16} />
//                 </button>
//               </motion.div>
//             ) : (
//               <motion.button
//                 key="search-closed"
//                 type="button"
//                 aria-label="Search"
//                 onClick={() => setSearchOpen(true)}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 className={iconBtn}
//               >
//                 <Search size={17} />
//               </motion.button>
//             )}
//           </AnimatePresence>
//         )}

//         {/* CREDITS */}

//         {Number.isFinite(headerCredits) && (
//           <button
//             type="button"
//             onClick={() => navigate("/billing")}
//             title="View billing and credits"
//             className={`hidden sm:inline-flex ${outlineBtn}`}
//           >
//             <Coins size={14} className="text-cyan-500" />

//             <span>
//               {headerCredits.toLocaleString("en-IN", {
//                 maximumFractionDigits: 3,
//               })}{" "}
//               credits
//             </span>
//           </button>
//         )}

//         {/* THEME */}

//         <button
//           type="button"
//           onClick={onThemeToggle}
//           aria-label="Toggle Theme"
//           className="hidden h-9 w-9 items-center justify-center rounded-lg border border-black/10 bg-white text-zinc-500 transition hover:bg-zinc-50 hover:text-zinc-800 sm:flex dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100"
//         >
//           {theme === "dark" ? (
//             <Moon size={16} />
//           ) : (
//             <Sun size={16} />
//           )}
//         </button>

//         {/* ASK Jeeva */}

//         <button
//           type="button"
//           onClick={emit("ask-Jeeva-open")}
//           className="relative hidden h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 sm:inline-flex dark:text-cyan-400"
//         >
//           <Sparkles size={14} />
//           <span>Ask Jeeva</span>

//           {cfg.askDot && (
//             <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
//           )}
//         </button>

//         {/* TAKE THE TOUR */}

//         {showTourPill && (
//           <button
//             type="button"
//             onClick={startTour}
//             className="hidden h-9 items-center gap-2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-cyan-400/10 pl-3 pr-2 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 xl:inline-flex dark:text-cyan-400"
//           >
//             <Compass size={14} />

//             <span>Take the tour</span>

//             <span
//               role="button"
//               aria-label="Dismiss tour"
//               onClick={dismissPill}
//               className="ml-0.5 rounded-full p-0.5 text-cyan-500/70 transition hover:bg-cyan-400/20 hover:text-cyan-500"
//             >
//               <X size={12} />
//             </span>
//           </button>
//         )}

//         {/* HELP */}

//         <button
//           type="button"
//           aria-label="Help"
//           onClick={emit("open-help")}
//           className={`${iconBtn} max-sm:hidden`}
//         >
//           <HelpCircle size={17} />
//           <Dot />
//         </button>

//         {/* NOTIFICATIONS */}

//         <div className="sm:relative" ref={notificationRef}>
//           <button
//             type="button"
//             aria-label="Notifications"
//             aria-expanded={notificationOpen}
//             onClick={() =>
//               setNotificationOpen((previous) => !previous)
//             }
//             className={iconBtn}
//           >
//             <Bell size={17} />

//             {unreadCount > 0 && (
//               <span className="absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-bold text-slate-950 ring-2 ring-white dark:ring-[#080a0d]">
//                 {unreadCount > 9 ? "9+" : unreadCount}
//               </span>
//             )}
//           </button>

//           {notificationOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -8, scale: 0.97 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               transition={{ duration: 0.18 }}
//               className="absolute inset-x-3 top-[calc(100%+8px)] z-[100] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[340px] dark:border-white/10 dark:bg-[#141519]"
//             >
//               <div className="flex items-center justify-between border-b border-black/5 px-4 py-3 dark:border-white/[0.06]">
//                 <div className="flex items-center gap-2">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10">
//                     <Bell
//                       size={15}
//                       className="text-cyan-500"
//                     />
//                   </div>

//                   <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
//                     Notifications
//                   </span>

//                   {unreadCount > 0 && (
//                     <span className="flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-cyan-500 px-1 text-[10px] font-bold text-white">
//                       {unreadCount}
//                     </span>
//                   )}
//                 </div>
//               </div>

//               <div className="flex items-center gap-2 px-4 py-2.5">
//                 <button
//                   type="button"
//                   onClick={markAllRead}
//                   disabled={unreadCount === 0}
//                   className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
//                 >
//                   <Check size={12} />
//                   Mark all read
//                 </button>

//                 <button
//                   type="button"
//                   onClick={clearAllNotifications}
//                   disabled={notifications.length === 0}
//                   className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
//                 >
//                   <Trash2 size={12} />
//                   Clear all
//                 </button>
//               </div>

//               <div className="max-h-[320px] overflow-y-auto">
//                 {notifications.length === 0 ? (
//                   <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
//                     <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-white/5">
//                       <Bell
//                         size={20}
//                         className="text-zinc-400"
//                       />
//                     </div>

//                     <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
//                       All caught up!
//                     </p>

//                     <p className="mt-1 text-xs text-zinc-500">
//                       You have no notifications right now.
//                     </p>
//                   </div>
//                 ) : (
//                   notifications.map((notification) => (
//                     <button
//                       key={notification.id}
//                       type="button"
//                       onClick={() =>
//                         markNotificationRead(notification.id)
//                       }
//                       className={`relative flex w-full gap-3 border-b border-black/[0.04] px-4 py-3 text-left transition hover:bg-zinc-50 dark:border-white/[0.04] dark:hover:bg-white/[0.03] ${
//                         !notification.read
//                           ? "bg-zinc-50 dark:bg-white/[0.025]"
//                           : "bg-white dark:bg-[#141519]"
//                       }`}
//                     >
//                       <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
//                         <AlertTriangle
//                           size={16}
//                           className="text-amber-500"
//                         />
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center justify-between gap-2">
//                           <p className="truncate text-[12px] font-bold text-zinc-800 dark:text-zinc-100">
//                             {notification.title}
//                           </p>

//                           {!notification.read && (
//                             <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
//                           )}
//                         </div>

//                         <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//                           {notification.message}
//                         </p>

//                         <p className="mt-1.5 text-[10px] text-zinc-400 dark:text-zinc-500">
//                           {notification.time}
//                         </p>
//                       </div>
//                     </button>
//                   ))
//                 )}
//               </div>

//               <div className="border-t border-black/[0.06] px-4 py-3 text-center dark:border-white/[0.06]">
//                 <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
//                   {notifications.length === 0
//                     ? "No notifications"
//                     : `All ${notifications.length} notification${
//                         notifications.length !== 1 ? "s" : ""
//                       } shown`}
//                 </p>
//               </div>
//             </motion.div>
//           )}
//         </div>

//         {/* PAGE-SPECIFIC ACTIONS */}

//         <div className="hidden items-center gap-2 sm:flex">{renderAction()}</div>
//       </div>

//       </div>

//       {/* POPOVERS */}

//       <AnimatePresence>
//         {tourOpen && cfg.tour && (
//           <TourPopover
//             name={cfg.tour}
//             onLater={closeTour}
//             onStart={startTour}
//           />
//         )}

//         {nudgeOpen && (
//           <NudgePopover
//             onClose={closeNudge}
//             onYes={() => {
//               closeNudge();

//               window.dispatchEvent(
//                 new CustomEvent("ask-Jeeva-open", {
//                   detail: {
//                     prompt: "Help me import a contact list",
//                   },
//                 })
//               );
//             }}
//           />
//         )}
//       </AnimatePresence>
//     </motion.header>

//     {/* MOBILE ACTION ROW (scrolls away with the page) */}
//     {(cfg.action || Number.isFinite(headerCredits)) && (
//       <div className="flex items-center gap-2 overflow-x-auto border-b border-black/5 bg-white/60 px-3 py-2 sm:hidden dark:border-white/5 dark:bg-[#080a0d]/60 [&>*]:shrink-0">
//         {Number.isFinite(headerCredits) && (
//           <button
//             type="button"
//             onClick={() => navigate("/billing")}
//             className={outlineBtn}
//           >
//             <Coins size={14} className="text-cyan-500" />
//             <span>
//               {headerCredits.toLocaleString("en-IN", {
//                 maximumFractionDigits: 3,
//               })}
//             </span>
//           </button>
//         )}

//         <button
//           type="button"
//           onClick={emit("ask-Jeeva-open")}
//           className={`${outlineBtn} !border-cyan-400/30 !bg-cyan-400/10 !text-cyan-600 dark:!text-cyan-400`}
//         >
//           <Sparkles size={14} />
//           <span>Ask Jeeva</span>
//         </button>

//         {renderAction(true)}
//       </div>
//     )}
//     </>
//   );
// }



// import React, {
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";

// import {
//   Bell,
//   Plus,
//   Search,
//   Copy,
//   Check,
//   Info,
//   HelpCircle,
//   RefreshCw,
//   Trash2,
//   Filter,
//   Zap,
//   Sun,
//   Moon,
//   AlertTriangle,
//   Sparkles,
//   Compass,
//   X,
//   Coins,
//   History,
//   Download,
//   Menu,
// } from "lucide-react";

// import { useLocation, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import billingApi from "../pages/admin/billing/billingApi";
// import { normalizeRole } from "../utils/permissionModules";

// // ============================================================
// // SMALL HELPERS
// // ============================================================

// const emit = (name, detail) => () =>
//   window.dispatchEvent(new CustomEvent(name, { detail }));

// const lsGet = (key) => {
//   try {
//     return localStorage.getItem(key);
//   } catch {
//     return null;
//   }
// };

// const lsSet = (key, value) => {
//   try {
//     localStorage.setItem(key, value);
//   } catch {
//     // Ignore storage errors
//   }
// };

// const readStoredObject = (key) => {
//   try {
//     const value = localStorage.getItem(key);
//     return value ? JSON.parse(value) : null;
//   } catch {
//     return null;
//   }
// };

// // ============================================================
// // AUTHENTICATED USER
// // ============================================================

// function getAuthContext() {
//   const auth = readStoredObject("JeevaAI_auth") || {};
//   const authUser = auth.user || {};

//   const savedUser = readStoredObject("JeevaAI_user") || {};
//   const legacyUser = readStoredObject("user") || {};

//   const user = {
//     ...legacyUser,
//     ...savedUser,
//     ...authUser,
//   };

//   const role = normalizeRole(
//     auth.role || user.role || user.user_role
//   );

//   const fullName =
//     user.full_name ||
//     user.name ||
//     [user.first_name, user.last_name]
//       .filter(Boolean)
//       .join(" ") ||
//     user.email ||
//     "Guest User";

//   const organization =
//     user.organization_name ||
//     user.organization ||
//     user.organizationName ||
//     auth.organization ||
//     user.company ||
//     user.companyName ||
//     "JeevaAI";

//   // Do not assume client_id is a workspace ID.
//   // Use only an explicitly supplied workspace_id.
//   const workspaceId =
//     user.workspace_id ||
//     auth.workspace_id ||
//     null;

//   return {
//     user: {
//       ...user,
//       name: fullName,
//       role,
//       organization,
//     },
//     role,
//     organization,
//     workspaceId,
//   };
// }

// function useAuthenticatedUser() {
//   const [authContext, setAuthContext] = useState(() =>
//     getAuthContext()
//   );

//   useEffect(() => {
//     const updateAuth = () => {
//       setAuthContext(getAuthContext());
//     };

//     window.addEventListener("storage", updateAuth);
//     window.addEventListener("auth-updated", updateAuth);
//     window.addEventListener("JeevaAI-auth-changed", updateAuth);

//     return () => {
//       window.removeEventListener("storage", updateAuth);
//       window.removeEventListener("auth-updated", updateAuth);
//       window.removeEventListener(
//         "JeevaAI-auth-changed",
//         updateAuth
//       );
//     };
//   }, []);

//   return authContext;
// }

// // ============================================================
// // META COUNTS
// // ============================================================

// /*
// Pages can publish counts like:

// window.__agentsMeta = { total: 1 };

// window.dispatchEvent(
//   new CustomEvent("agents-meta", {
//     detail: { total: 1 }
//   })
// );
// */

// function useMeta(key) {
//   const globalKey = `__${key}Meta`;

//   const [meta, setMeta] = useState(
//     () =>
//       (typeof window !== "undefined" && window[globalKey]) || {}
//   );

//   useEffect(() => {
//     const onMeta = (event) => {
//       setMeta({
//         ...(event.detail || window[globalKey] || {}),
//       });
//     };

//     window.addEventListener(`${key}-meta`, onMeta);

//     return () => {
//       window.removeEventListener(`${key}-meta`, onMeta);
//     };
//   }, [key, globalKey]);

//   return meta;
// }

// const countText = (total, singular, plural, fallback) => {
//   if (typeof total !== "number") return fallback;

//   return `${total} ${total === 1 ? singular : plural}`;
// };

// // ============================================================
// // ROUTE CONFIG
// // ============================================================

// function useRouteConfig(meta, role) {
//   const { pathname: raw } = useLocation();

//   const pathname =
//     raw.length > 1 ? raw.replace(/\/+$/, "") : raw;

//   const isSuperadmin = role === "superadmin";
//   const isAdmin = role === "admin";
//   const isUser = role === "user";

//   const isDashboard =
//     pathname === "/dashboard" ||
//     pathname === "/superadmin/dashboard" ||
//     pathname === "/admin/dashboard" ||
//     pathname === "/user/dashboard";

//   const dashboardTitles = {
//     superadmin: "Superadmin Dashboard",
//     admin: "Admin Dashboard",
//     user: "Dashboard",
//   };

//   const base = {
//     title: "Dashboard",
//     subtitle: "Overview of your voice AI platform",
//     search: true,
//     action: null,
//     tour: null,
//     nudge: false,
//     askDot: false,
//     kind: "default",
//   };

//   // ==========================================================
//   // DASHBOARDS
//   // ==========================================================

//   if (isDashboard) {
//     return {
//       ...base,
//       title: dashboardTitles[role] || "Dashboard",
//       subtitle:
//         isSuperadmin
//           ? "Monitor and manage the entire Ravan AI platform"
//           : isAdmin
//           ? "Manage your organization and voice AI operations"
//           : "Your voice AI workspace overview",
//       action: isAdmin ? "new-agent" : null,
//     };
//   }

//   // ==========================================================
//   // SUPERADMIN MODULES
//   // ==========================================================

//   if (isSuperadmin) {
//     // Organizations
//     if (
//       pathname === "/superadmin/organizations" ||
//       pathname.startsWith("/superadmin/organizations/")
//     ) {
//       const isDetail =
//         pathname !== "/superadmin/organizations";

//       return {
//         ...base,
//         title: isDetail
//           ? "Organization Details"
//           : "Organizations",
//         subtitle: isDetail
//           ? "View organization information and account activity"
//           : "Manage all organizations registered on the platform",
//         search: true,
//         action: null,
//         kind: isDetail ? "organization-detail" : "organizations",
//       };
//     }

//     // Platform Users
//     if (
//       pathname === "/superadmin/users" ||
//       pathname.startsWith("/superadmin/users/")
//     ) {
//       const isDetail = pathname !== "/superadmin/users";

//       return {
//         ...base,
//         title: isDetail ? "User Details" : "Platform Users",
//         subtitle: isDetail
//           ? "Review platform user information and permissions"
//           : "Manage users and their platform access",
//         search: true,
//         action: null,
//         kind: isDetail ? "user-detail" : "platform-users",
//       };
//     }

//     // Credits
//     if (pathname === "/superadmin/credits") {
//       return {
//         ...base,
//         title: "Credits",
//         subtitle:
//           "Manage organization credits, balances and usage",
//         search: false,
//         action: null,
//         kind: "platform-credits",
//       };
//     }

//     // Transactions
//     if (pathname === "/superadmin/transactions") {
//       return {
//         ...base,
//         title: "Transactions",
//         subtitle:
//           "Monitor credit transactions across organizations",
//         search: false,
//         action: null,
//         kind: "platform-transactions",
//       };
//     }

//     // Platform Analytics
//     if (
//       pathname === "/superadmin/analytics" ||
//       pathname.startsWith("/superadmin/analytics/")
//     ) {
//       return {
//         ...base,
//         title: "Platform Analytics",
//         subtitle:
//           "Analyze platform performance and organization activity",
//         search: false,
//         action: null,
//         kind: "platform-analytics",
//       };
//     }

//     // Audit Logs
//     if (pathname === "/superadmin/audit-logs") {
//       return {
//         ...base,
//         title: "Audit Logs",
//         subtitle:
//           "Monitor administrative actions and platform activity",
//         search: false,
//         action: null,
//         kind: "audit-logs",
//       };
//     }

//     // Superadmin Profile
//     if (
//       pathname === "/superadmin/profile" ||
//       pathname === "/profile"
//     ) {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your Superadmin account information",
//         search: false,
//         action: null,
//         kind: "superadmin-profile",
//       };
//     }

//     // Superadmin Settings
//     if (pathname === "/superadmin/settings") {
//       return {
//         ...base,
//         title: "Platform Settings",
//         subtitle: "Manage platform-level settings",
//         search: false,
//         action: null,
//         kind: "platform-settings",
//       };
//     }
//   }

//   // ==========================================================
//   // ADMIN MODULES
//   // ==========================================================

//   if (isAdmin) {
//     // Organization
//     if (
//       pathname === "/organization" ||
//       pathname === "/admin/organization" ||
//       pathname === "/admin/organizations"
//     ) {
//       return {
//         ...base,
//         title: "Organization",
//         subtitle:
//           "Manage your organization profile and configuration",
//         search: false,
//         action: null,
//         kind: "organization",
//       };
//     }

//     // Users
//     if (
//       pathname === "/users" ||
//       pathname === "/admin/users"
//     ) {
//       return {
//         ...base,
//         title: "Users",
//         subtitle:
//           "Manage organization users and their access permissions",
//         search: true,
//         action: null,
//         kind: "users",
//       };
//     }

//     // Agents
//     if (pathname === "/agents") {
//       return {
//         ...base,
//         title: "Agents",
//         subtitle: countText(
//           meta.agents.total,
//           "total agent",
//           "total agents",
//           "Manage your voice AI agents"
//         ),
//         search: true,
//         action: "new-agent",
//         kind: "agents",
//       };
//     }

//     if (
//       pathname === "/agents/create" ||
//       pathname === "/agents/new"
//     ) {
//       return {
//         ...base,
//         title: "Create Agent",
//         subtitle: "Build a new AI assistant",
//         search: false,
//         action: null,
//         kind: "agent-create",
//       };
//     }

//     if (pathname.startsWith("/agents/")) {
//       return {
//         ...base,
//         title: "Agent Details",
//         subtitle: "View and manage your AI agent",
//         search: false,
//         action: null,
//         kind: "agent-detail",
//       };
//     }

//     // Knowledge Base
//     if (pathname === "/knowledge-base") {
//       return {
//         ...base,
//         title: "Knowledge Base",
//         subtitle: countText(
//           meta.kb.total,
//           "knowledge base",
//           "knowledge bases",
//           "Manage your knowledge bases and sources"
//         ),
//         search: true,
//         action: "kb-create",
//         kind: "kb-list",
//       };
//     }

//     if (pathname.startsWith("/knowledge-base/")) {
//       return {
//         ...base,
//         title:
//           meta.kb.name ||
//           pathname.split("/").filter(Boolean)[1] ||
//           "Knowledge Base",
//         subtitle: "Manage knowledge base sources and settings",
//         search: false,
//         action: "kb-detail",
//         kind: "kb-detail",
//       };
//     }

//     // Functions
//     if (
//       pathname === "/functions" ||
//       pathname.startsWith("/functions/")
//     ) {
//       return {
//         ...base,
//         title: "Functions",
//         subtitle:
//           "Manage custom functions and agent capabilities",
//         search: true,
//         action: null,
//         kind: "functions",
//       };
//     }

//     // Inbound
//     if (
//       pathname === "/inbound" ||
//       pathname === "/inbound-calls"
//     ) {
//       return {
//         ...base,
//         title: "Inbound Calls",
//         subtitle:
//           "Manage inbound call routing and dispatch rules",
//         search: false,
//         action: null,
//         kind: "inbound",
//       };
//     }

//     // Outbound / Campaigns
//     if (
//       pathname === "/outbound" ||
//       pathname === "/campaigns"
//     ) {
//       return {
//         ...base,
//         title:
//           pathname === "/outbound" ? "Outbound" : "Campaigns",
//         subtitle: countText(
//           meta.campaigns.total,
//           "total campaign",
//           "total campaigns",
//           "Manage your outbound campaigns"
//         ),
//         search: true,
//         action: "new-campaign",
//         kind: "campaigns",
//       };
//     }

//     if (
//       pathname === "/outbound/new" ||
//       pathname === "/campaigns/new"
//     ) {
//       return {
//         ...base,
//         title: "New Campaign",
//         subtitle: "Create a new outbound campaign",
//         search: false,
//         action: null,
//         kind: "campaign-create",
//       };
//     }

//     if (
//       pathname.startsWith("/outbound/") ||
//       pathname.startsWith("/campaigns/")
//     ) {
//       return {
//         ...base,
//         title: "Campaign Details",
//         subtitle: "View and manage your campaign",
//         search: false,
//         action: null,
//         kind: "campaign-detail",
//       };
//     }

//     // Contacts
//     if (pathname === "/contacts") {
//       return {
//         ...base,
//         title: "Contacts",
//         subtitle:
//           "Manage your global contact list and campaign assignments",
//         search: false,
//         action: null,
//         nudge: true,
//         askDot: true,
//         kind: "contacts",
//       };
//     }

//     // Calls
//     if (
//       pathname === "/calls" ||
//       pathname === "/call-sessions"
//     ) {
//       return {
//         ...base,
//         title: "All Calls History",
//         subtitle: countText(
//           meta.calls.total,
//           "call total",
//           "calls total",
//           "Review call logs and recordings"
//         ),
//         search: true,
//         action: "calls",
//         tour: "Call history",
//         kind: "calls",
//       };
//     }

//     // Integrations
//     if (
//       pathname === "/integrations" ||
//       pathname.startsWith("/integrations/")
//     ) {
//       return {
//         ...base,
//         title: "Integrations",
//         subtitle:
//           "Connect and manage external tools that power your agents",
//         search: false,
//         action: null,
//         tour: "Integrations",
//         askDot: true,
//         kind: "integrations",
//       };
//     }

//     // Phone Numbers
//     if (
//       pathname === "/phone-numbers" ||
//       pathname === "/phone-number"
//     ) {
//       return {
//         ...base,
//         title: "Phone Numbers",
//         subtitle:
//           "Connect a provider, buy numbers, and route calls to AI agents",
//         search: false,
//         action: null,
//         tour: "Phone numbers",
//         askDot: true,
//         kind: "phone-numbers",
//       };
//     }

//     // Analytics
//     if (
//       pathname === "/analytics" ||
//       pathname.startsWith("/analytics/")
//     ) {
//       return {
//         ...base,
//         title: "Analytics",
//         subtitle:
//           "Track calls, performance, usage and agent activity",
//         search: false,
//         action: null,
//         kind: "analytics",
//       };
//     }

//     // Billing
//     if (pathname === "/billing") {
//       return {
//         ...base,
//         title: "Billing & Credits",
//         subtitle:
//           "Manage your organization's credits, plan and usage",
//         search: false,
//         action: null,
//         askDot: true,
//         kind: "billing",
//       };
//     }

//     // Webhooks
//     if (
//       pathname === "/webhooks" ||
//       pathname.startsWith("/webhooks/")
//     ) {
//       return {
//         ...base,
//         title: "Webhooks",
//         subtitle:
//           "Configure and manage webhook integrations",
//         search: true,
//         action: null,
//         kind: "webhooks",
//       };
//     }

//     // API Keys
//     if (
//       pathname === "/api-keys" ||
//       pathname.startsWith("/api-keys/")
//     ) {
//       return {
//         ...base,
//         title: "API Keys",
//         subtitle:
//           "Manage API credentials and access",
//         search: false,
//         action: null,
//         kind: "api-keys",
//       };
//     }

//     // Admin Profile
//     if (pathname === "/profile") {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your personal account information",
//         search: false,
//         action: null,
//         kind: "admin-profile",
//       };
//     }

//     // Admin Settings
//     if (pathname === "/settings") {
//       return {
//         ...base,
//         title: "Settings",
//         subtitle: "Manage your account preferences",
//         search: false,
//         action: null,
//         kind: "settings",
//       };
//     }
//   }

//   // ==========================================================
//   // USER MODULES
//   // ==========================================================

//   if (isUser) {
//     if (pathname === "/profile") {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your personal account information",
//         search: false,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-agents" ||
//       pathname === "/user/agents"
//     ) {
//       return {
//         ...base,
//         title: "My Agents",
//         subtitle: "View your available AI agents",
//         search: true,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-campaigns" ||
//       pathname === "/user/campaigns"
//     ) {
//       return {
//         ...base,
//         title: "My Campaigns",
//         subtitle: "View your campaign activity",
//         search: true,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-calls" ||
//       pathname === "/user/calls"
//     ) {
//       return {
//         ...base,
//         title: "My Calls",
//         subtitle: "Review your call history",
//         search: true,
//         action: null,
//       };
//     }
//   }

//   // ==========================================================
//   // SHARED FALLBACK ROUTES
//   // ==========================================================

//   if (pathname === "/settings") {
//     return {
//       ...base,
//       title: "Settings",
//       subtitle: "Manage your account preferences",
//       search: false,
//       action: null,
//     };
//   }

//   if (
//     pathname === "/self-learning" ||
//     pathname.startsWith("/self-learning/")
//   ) {
//     return {
//       ...base,
//       title: "Self Learning",
//       subtitle: "Review AI learning suggestions from call feedback",
//       search: false,
//       action: null,
//     };
//   }

//   if (pathname === "/profile") {
//     return {
//       ...base,
//       title: "Profile",
//       subtitle: "Manage your profile information",
//       search: false,
//       action: null,
//     };
//   }

//   return base;
// }

// // ============================================================
// // SHARED STYLES
// // ============================================================

// const outlineBtn =
//   "inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-black/10 bg-white px-3 text-[13px] font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/5";

// const primaryBtn =
//   "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-400 px-5 max-sm:px-3 text-[14px] font-semibold text-slate-950 shadow-[0_0_0_1px_rgba(34,211,238,0.25)] transition hover:bg-cyan-300";

// const iconBtn =
//   "relative flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-black/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100";

// const Dot = () => (
//   <span className="absolute right-1 top-1 h-[7px] w-[7px] rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
// );

// // ============================================================
// // TOUR POPOVER
// // ============================================================

// function TourPopover({ name, onLater, onStart }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -6 }}
//       transition={{ duration: 0.18 }}
//       className="absolute right-3 top-[calc(100%+10px)] z-50 w-[320px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-4 shadow-2xl sm:right-6 dark:bg-[#15161A]"
//     >
//       <span className="absolute -top-1.5 right-14 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[150px] dark:bg-[#15161A]" />

//       <button
//         type="button"
//         aria-label="Close"
//         onClick={onLater}
//         className="absolute right-3 top-3 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
//       >
//         <X size={15} />
//       </button>

//       <div className="flex gap-3">
//         <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-500">
//           <Compass size={16} />
//         </div>

//         <div className="min-w-0 pr-4">
//           <p className="text-[14px] font-bold text-zinc-900 dark:text-zinc-50">
//             New to {name}?
//           </p>

//           <p className="mt-1.5 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//             A step-by-step tour shows how this page works, from
//             start to finish. Look for Guide me buttons for the
//             details of each part.
//           </p>
//         </div>
//       </div>

//       <div className="mt-4 flex items-center justify-end gap-2">
//         <button
//           type="button"
//           onClick={onLater}
//           className="rounded-lg px-3 py-1.5 text-[12px] font-medium text-zinc-500 transition hover:text-zinc-800 dark:hover:text-zinc-200"
//         >
//           Later
//         </button>

//         <button
//           type="button"
//           onClick={onStart}
//           className="rounded-lg bg-cyan-400 px-3.5 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
//         >
//           Start the tour
//         </button>
//       </div>
//     </motion.div>
//   );
// }

// // ============================================================
// // NUDGE POPOVER
// // ============================================================

// function NudgePopover({ onClose, onYes }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -6 }}
//       transition={{ duration: 0.18 }}
//       className="absolute right-3 top-[calc(100%+6px)] z-50 w-[250px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-3.5 shadow-2xl sm:right-[250px] dark:bg-[#15161A]"
//     >
//       <span className="absolute -top-1.5 right-8 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[70px] dark:bg-[#15161A]" />

//       <button
//         type="button"
//         aria-label="Close"
//         onClick={onClose}
//         className="absolute right-2.5 top-2.5 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
//       >
//         <X size={14} />
//       </button>

//       <p className="pr-5 text-[13px] font-medium leading-snug text-zinc-800 dark:text-zinc-100">
//         No contacts yet — want help importing a list?
//       </p>

//       <button
//         type="button"
//         onClick={onYes}
//         className="mt-3 rounded-lg bg-cyan-400 px-3 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
//       >
//         Yes, help me
//       </button>
//     </motion.div>
//   );
// }

// // ============================================================
// // HEADER
// // ============================================================

// export default function Header({
//   onThemeToggle,
//   theme,
//   credits = null,
//   workspaceId,
//   onMenuClick,
// }) {
//   // ==========================================================
//   // AUTH
//   // ==========================================================

//   const authContext = useAuthenticatedUser();

//   const user = authContext.user;
//   const role = authContext.role;

//   const currentWorkspaceId =
//     workspaceId || authContext.workspaceId || null;

//   // ==========================================================
//   // META
//   // ==========================================================

//   const meta = {
//     agents: useMeta("agents"),
//     kb: useMeta("kb"),
//     campaigns: useMeta("campaigns"),
//     calls: useMeta("calls"),
//   };

//   const cfg = useRouteConfig(meta, role);

//   const { pathname } = useLocation();
//   const navigate = useNavigate();

//   // Knowledge Base pages get their own header layout
//   const isKb =
//     cfg.action === "kb-create" || cfg.action === "kb-detail";
//   const isKbDetail = cfg.action === "kb-detail";

//   // ==========================================================
//   // CREDIT BALANCE
//   // ==========================================================

//   const [headerCredits, setHeaderCredits] = useState(
//     Number.isFinite(Number(credits)) ? Number(credits) : null
//   );

//   useEffect(() => {
//     let isMounted = true;

//     const fetchCreditBalance = async () => {
//       // The Admin balance endpoint resolves the logged-in
//       // user's organization automatically.
//       if (role !== "admin") {
//         if (isMounted && Number.isFinite(Number(credits))) {
//           setHeaderCredits(Number(credits));
//         }
//         return;
//       }

//       try {
//         const response = await billingApi.getBalance();

//         const data =
//           response && response.data
//             ? response.data
//             : response;

//         if (
//           isMounted &&
//           data &&
//           data.credit_balance !== undefined &&
//           data.credit_balance !== null
//         ) {
//           setHeaderCredits(Number(data.credit_balance));
//         }
//       } catch (error) {
//         console.error(
//           "Failed to fetch header credit balance:",
//           error
//         );
//       }
//     };

//     fetchCreditBalance();

//     return () => {
//       isMounted = false;
//     };
//   }, [pathname, role, credits]);

//   const [copied, setCopied] = useState(false);

//   // ==========================================================
//   // SEARCH
//   // ==========================================================

//   const [searchOpen, setSearchOpen] = useState(false);
//   const [query, setQuery] = useState("");

//   const searchRef = useRef(null);

//   useEffect(() => {
//     setSearchOpen(false);
//     setQuery("");
//   }, [pathname]);

//   useEffect(() => {
//     if (searchOpen) {
//       searchRef.current?.focus();
//     }
//   }, [searchOpen]);

//   useEffect(() => {
//     const onKey = (event) => {
//       if (
//         (event.metaKey || event.ctrlKey) &&
//         event.key.toLowerCase() === "k" &&
//         cfg.search
//       ) {
//         event.preventDefault();
//         setSearchOpen((previous) => !previous);
//       }
//     };

//     window.addEventListener("keydown", onKey);

//     return () => {
//       window.removeEventListener("keydown", onKey);
//     };
//   }, [cfg.search]);

//   // ==========================================================
//   // TOUR + NUDGE
//   // ==========================================================

//   const [pillDismissed, setPillDismissed] = useState(
//     () => lsGet("Jeeva_tour_pill_dismissed") === "1"
//   );

//   const tourKey = `Jeeva_tour_seen:${pathname}`;
//   const nudgeKey = `Jeeva_nudge_seen:${pathname}`;

//   const [tourOpen, setTourOpen] = useState(false);
//   const [nudgeOpen, setNudgeOpen] = useState(false);

//   useEffect(() => {
//     setTourOpen(
//       !!cfg.tour && lsGet(tourKey) !== "1"
//     );

//     setNudgeOpen(
//       cfg.nudge && lsGet(nudgeKey) !== "1"
//     );
//   }, [
//     pathname,
//     cfg.tour,
//     cfg.nudge,
//     tourKey,
//     nudgeKey,
//   ]);

//   const closeTour = () => {
//     lsSet(tourKey, "1");
//     setTourOpen(false);
//   };

//   const startTour = useCallback(() => {
//     lsSet(tourKey, "1");
//     setTourOpen(false);

//     window.dispatchEvent(
//       new CustomEvent("start-tour", {
//         detail: { path: pathname },
//       })
//     );
//   }, [tourKey, pathname]);

//   const closeNudge = () => {
//     lsSet(nudgeKey, "1");
//     setNudgeOpen(false);
//   };

//   const dismissPill = (event) => {
//     event.stopPropagation();

//     lsSet("Jeeva_tour_pill_dismissed", "1");
//     setPillDismissed(true);
//   };

//   const showTourPill =
//     !pillDismissed && !tourOpen;

//   // ==========================================================
//   // NOTIFICATIONS
//   // ==========================================================

//   // Real notifications will be connected after the backend
//   // notification endpoints are confirmed.
//   const [notifications, setNotifications] = useState([]);

//   const [notificationOpen, setNotificationOpen] =
//     useState(false);

//   const notificationRef = useRef(null);

//   const unreadCount = notifications.filter(
//     (notification) => !notification.read
//   ).length;

//   const markAllRead = () => {
//     setNotifications((previous) =>
//       previous.map((notification) => ({
//         ...notification,
//         read: true,
//       }))
//     );
//   };

//   const clearAllNotifications = () => {
//     setNotifications([]);
//   };

//   const markNotificationRead = (id) => {
//     setNotifications((previous) =>
//       previous.map((notification) =>
//         notification.id === id
//           ? { ...notification, read: true }
//           : notification
//       )
//     );
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         notificationRef.current &&
//         !notificationRef.current.contains(event.target)
//       ) {
//         setNotificationOpen(false);
//       }
//     };

//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         setNotificationOpen(false);
//         setSearchOpen(false);
//       }
//     };

//     document.addEventListener(
//       "mousedown",
//       handleClickOutside
//     );

//     document.addEventListener(
//       "keydown",
//       handleEscape
//     );

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleClickOutside
//       );

//       document.removeEventListener(
//         "keydown",
//         handleEscape
//       );
//     };
//   }, []);

//   // ==========================================================
//   // COPY WORKSPACE ID
//   // ==========================================================

//   const handleCopyWorkspaceId = async () => {
//     if (!currentWorkspaceId) return;

//     try {
//       if (!navigator.clipboard?.writeText) {
//         throw new Error("Clipboard is not available");
//       }

//       await navigator.clipboard.writeText(
//         String(currentWorkspaceId)
//       );

//       setCopied(true);

//       window.setTimeout(() => {
//         setCopied(false);
//       }, 1400);
//     } catch (error) {
//       console.error("Unable to copy workspace ID:", error);
//     }
//   };

//   // ==========================================================
//   // PAGE ACTIONS
//   // ==========================================================

//   const renderAction = (mobileRow = false) => {
//     const labelCls = mobileRow ? "" : "hidden sm:inline";
//     const lgLabelCls = mobileRow ? "" : "hidden lg:inline";
//     const clearCacheHide = mobileRow ? "" : "max-sm:hidden";
//     switch (cfg.action) {
//       case "new-agent":
//         return (
//           <button
//             type="button"
//             onClick={() => navigate("/agents/create")}
//             aria-label="New Agent"
//             className={primaryBtn}
//           >
//             <Plus size={16} strokeWidth={2.4} />
//             <span className={labelCls}>
//               New Agent
//             </span>
//           </button>
//         );

//       case "new-campaign":
//         return (
//           <button
//             type="button"
//             onClick={() => navigate("/outbound/new")}
//             aria-label="New Campaign"
//             className={primaryBtn}
//           >
//             <Plus size={16} strokeWidth={2.4} />
//             <span className={labelCls}>
//               New Campaign
//             </span>
//           </button>
//         );

//       case "kb-create":
//         return (
//           <>
//             <button
//               type="button"
//               aria-label="Guide"
//               onClick={startTour}
//               className={`${iconBtn} !text-cyan-500 ${
//                 mobileRow ? "shrink-0" : ""
//               }`}
//             >
//               <Compass size={16} />
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-create")}
//               aria-label="Create Knowledge Base"
//               className={`${primaryBtn} ${
//                 mobileRow
//                   ? "order-first min-w-0 flex-1 justify-center !px-3"
//                   : ""
//               }`}
//             >
//               <Plus size={16} strokeWidth={2.4} />
//               <span className={labelCls}>
//                 {mobileRow ? (
//                   <>
//                     <span className="max-[419px]:hidden">
//                       Create Knowledge Base
//                     </span>
//                     <span className="min-[420px]:hidden">Create</span>
//                   </>
//                 ) : (
//                   "Create Knowledge Base"
//                 )}
//               </span>
//             </button>
//           </>
//         );

//       case "kb-detail":
//         return (
//           <div
//             className={
//               mobileRow
//                 ? "contents"
//                 : "flex items-center gap-1.5 sm:gap-2"
//             }
//           >
//             <button
//               type="button"
//               onClick={emit("kb-refresh")}
//               aria-label="Refresh"
//               className={outlineBtn}
//             >
//               <RefreshCw size={14} />
//               <span className={lgLabelCls}>
//                 Refresh
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-clear-cache")}
//               aria-label="Clear cache"
//               className={`${outlineBtn} ${clearCacheHide}`}
//             >
//               <Zap size={14} />
//               <span className={lgLabelCls}>
//                 Clear cache
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-exclusions")}
//               className={outlineBtn}
//             >
//               <Filter size={14} />
//               <span>Exclusions</span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-delete")}
//               className={`${outlineBtn} hover:!border-red-200 hover:!bg-red-50 hover:!text-red-500 dark:hover:!border-red-500/30 dark:hover:!bg-red-500/10 dark:hover:!text-red-400`}
//             >
//               <Trash2 size={14} />
//               <span>Delete</span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-add-source")}
//               aria-label="Add Source"
//               className={`${primaryBtn} !h-9 !px-3 sm:!px-4 !text-[13px] ${
//                 mobileRow ? "order-first" : ""
//               }`}
//             >
//               <Plus size={15} strokeWidth={2.6} />
//               <span className={labelCls}>Add Source</span>
//             </button>
//           </div>
//         );

//       case "calls":
//         return (
//           <div className="flex items-center gap-1.5 sm:gap-2">
//             <button
//               type="button"
//               onClick={emit("calls-refresh")}
//               aria-label="Refresh"
//               className={outlineBtn}
//             >
//               <RefreshCw size={14} />
//               <span className={lgLabelCls}>
//                 Refresh
//               </span>
//             </button>

//             <button
//               type="button"
//               aria-label="History"
//               onClick={emit("calls-history")}
//               className={`${outlineBtn} !px-2.5`}
//             >
//               <History size={15} />
//             </button>

//             <button
//               type="button"
//               aria-label="Guide"
//               onClick={startTour}
//               className={`${iconBtn} !text-cyan-500`}
//             >
//               <Compass size={16} />
//             </button>

//             {/* <button
//               type="button"
//               onClick={emit("calls-export")}
//               className={outlineBtn}
//             >
//               <Download size={14} />
//               <span className={lgLabelCls}>
//                 Export
//               </span>
//             </button> */}
//           </div>
//         );

//       default:
//         return null;
//     }
//   };

//   // ==========================================================
//   // JSX
//   // ==========================================================

//   return (
//     <>
//     <motion.header
//       initial={{ y: -18, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{
//         duration: 0.45,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className="sticky top-0 z-30 border-b border-black/10 bg-white/95 antialiased backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#080a0d]/95"
//     >
//       <div className="flex min-h-[56px] items-center justify-between gap-2 px-3 sm:min-h-[72px] sm:gap-4 sm:px-6">
//       {/* LEFT: MENU BUTTON (mobile) + TITLE + SUBTITLE */}

//       <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none sm:shrink-0">
//         <button
//           type="button"
//           onClick={onMenuClick}
//           aria-label="Open menu"
//           className={`${iconBtn} shrink-0 lg:hidden`}
//         >
//           <Menu size={20} />
//         </button>

//         <div className="min-w-0 flex-1 sm:flex-none">
//           <motion.h2
//             key={cfg.title}
//             initial={{ opacity: 0, y: 5 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.22 }}
//             className="flex min-w-0 items-center gap-2 text-[16px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
//           >
//             <span
//               className="max-w-full truncate sm:max-w-[280px]"
//               title={cfg.title}
//             >
//               {cfg.title}
//             </span>

//             <Info
//               size={14}
//               strokeWidth={2}
//               className="hidden shrink-0 text-zinc-400 sm:block dark:text-zinc-500"
//             />
//           </motion.h2>

//           <motion.div
//             key={`${cfg.title}-${cfg.subtitle}`}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.08 }}
//             className="mt-1 hidden items-center gap-2 text-[12px] text-zinc-600 sm:flex dark:text-zinc-400"
//           >
//             {cfg.subtitle && (
//               <>
//                 <span className="hidden sm:inline">
//                   {cfg.subtitle}
//                 </span>

//                 {currentWorkspaceId && (
//                   <span className="hidden text-zinc-400 sm:inline">
//                     ·
//                   </span>
//                 )}
//               </>
//             )}

//             <span className="max-w-[110px] truncate font-mono text-[11px] font-medium tracking-tight text-zinc-500 sm:max-w-none">
//               # {currentWorkspaceId || "Workspace ID unavailable"}
//             </span>

//             {currentWorkspaceId && (
//               <button
//                 type="button"
//                 aria-label="Copy workspace ID"
//                 onClick={handleCopyWorkspaceId}
//                 className="shrink-0 rounded p-0.5 text-zinc-400 transition-colors hover:bg-black/5 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-zinc-200"
//               >
//                 {copied ? (
//                   <Check
//                     size={11}
//                     className="text-emerald-500"
//                     strokeWidth={3}
//                   />
//                 ) : (
//                   <Copy size={11} />
//                 )}
//               </button>
//             )}
//           </motion.div>
//         </div>
//       </div>

//       {/* RIGHT */}

//       <div className="flex shrink-0 items-center justify-end gap-1 sm:min-w-0 sm:flex-1 sm:gap-2.5">
//         {/* SEARCH */}

//         {cfg.search && (
//           <AnimatePresence initial={false} mode="wait">
//             {searchOpen ? (
//               <motion.div
//                 key="search-open"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.15 }}
//                 className="fixed inset-x-3 top-3 z-50 flex h-11 items-center gap-2 rounded-lg border border-cyan-500/40 bg-white px-3 shadow-xl ring-2 ring-cyan-500/15 md:static md:inset-auto md:z-auto md:h-9 md:w-60 md:overflow-hidden md:shadow-none dark:bg-[#0D0F12]"
//               >
//                 <Search
//                   size={15}
//                   className="shrink-0 text-zinc-400"
//                 />

//                 <input
//                   ref={searchRef}
//                   value={query}
//                   onChange={(event) =>
//                     setQuery(event.target.value)
//                   }
//                   onKeyDown={(event) => {
//                     if (event.key === "Enter") {
//                       window.dispatchEvent(
//                         new CustomEvent("global-search", {
//                           detail: { query },
//                         })
//                       );
//                     }
//                   }}
//                   placeholder="Search..."
//                   aria-label="Search"
//                   className="min-w-0 flex-1 bg-transparent text-base font-medium text-zinc-800 outline-none placeholder:text-zinc-400 md:text-[13px] dark:text-zinc-100"
//                 />

//                 <kbd className="hidden rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-500 md:inline dark:border-white/10 dark:bg-white/5">
//                   Esc
//                 </kbd>

//                 <button
//                   type="button"
//                   aria-label="Close search"
//                   onClick={() => setSearchOpen(false)}
//                   className="shrink-0 text-zinc-400 md:hidden"
//                 >
//                   <X size={16} />
//                 </button>
//               </motion.div>
//             ) : (
//               <motion.button
//                 key="search-closed"
//                 type="button"
//                 aria-label="Search"
//                 onClick={() => setSearchOpen(true)}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 className={iconBtn}
//               >
//                 <Search size={17} />
//               </motion.button>
//             )}
//           </AnimatePresence>
//         )}

//         {/* CREDITS */}

//         {Number.isFinite(headerCredits) && (
//           <button
//             type="button"
//             onClick={() => navigate("/billing")}
//             title="View billing and credits"
//             className={`${
//               isKb ? "max-sm:hidden" : "hidden sm:inline-flex"
//             } ${outlineBtn}`}
//           >
//             <Coins size={14} className="text-cyan-500" />

//             <span>
//               {headerCredits.toLocaleString("en-IN", {
//                 maximumFractionDigits: 3,
//               })}{" "}
//               credits
//             </span>
//           </button>
//         )}

//         {/* THEME */}

//         <button
//           type="button"
//           onClick={onThemeToggle}
//           aria-label="Toggle Theme"
//           className="hidden h-9 w-9 items-center justify-center rounded-lg border border-black/10 bg-white text-zinc-500 transition hover:bg-zinc-50 hover:text-zinc-800 sm:flex dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100"
//         >
//           {theme === "dark" ? (
//             <Moon size={16} />
//           ) : (
//             <Sun size={16} />
//           )}
//         </button>

//         {/* ASK Jeeva */}

//         <button
//           type="button"
//           onClick={emit("ask-Jeeva-open")}
//           className="relative hidden h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 sm:inline-flex dark:text-cyan-400"
//         >
//           <Sparkles size={14} />
//           <span>Ask Jeeva</span>

//           {cfg.askDot && (
//             <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
//           )}
//         </button>

//         {/* TAKE THE TOUR */}

//         {showTourPill && (
//           <button
//             type="button"
//             onClick={startTour}
//             className="hidden h-9 items-center gap-2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-cyan-400/10 pl-3 pr-2 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 xl:inline-flex dark:text-cyan-400"
//           >
//             <Compass size={14} />

//             <span>Take the tour</span>

//             <span
//               role="button"
//               aria-label="Dismiss tour"
//               onClick={dismissPill}
//               className="ml-0.5 rounded-full p-0.5 text-cyan-500/70 transition hover:bg-cyan-400/20 hover:text-cyan-500"
//             >
//               <X size={12} />
//             </span>
//           </button>
//         )}

//         {/* HELP */}

//         <button
//           type="button"
//           aria-label="Help"
//           onClick={emit("open-help")}
//           className={`${iconBtn} max-sm:hidden`}
//         >
//           <HelpCircle size={17} />
//           <Dot />
//         </button>

//         {/* NOTIFICATIONS */}

//         <div className="sm:relative" ref={notificationRef}>
//           <button
//             type="button"
//             aria-label="Notifications"
//             aria-expanded={notificationOpen}
//             onClick={() =>
//               setNotificationOpen((previous) => !previous)
//             }
//             className={iconBtn}
//           >
//             <Bell size={17} />

//             {unreadCount > 0 && (
//               <span className="absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-bold text-slate-950 ring-2 ring-white dark:ring-[#080a0d]">
//                 {unreadCount > 9 ? "9+" : unreadCount}
//               </span>
//             )}
//           </button>

//           {notificationOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -8, scale: 0.97 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               transition={{ duration: 0.18 }}
//               className="absolute inset-x-3 top-[calc(100%+8px)] z-[100] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[340px] dark:border-white/10 dark:bg-[#141519]"
//             >
//               <div className="flex items-center justify-between border-b border-black/5 px-4 py-3 dark:border-white/[0.06]">
//                 <div className="flex items-center gap-2">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10">
//                     <Bell
//                       size={15}
//                       className="text-cyan-500"
//                     />
//                   </div>

//                   <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
//                     Notifications
//                   </span>

//                   {unreadCount > 0 && (
//                     <span className="flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-cyan-500 px-1 text-[10px] font-bold text-white">
//                       {unreadCount}
//                     </span>
//                   )}
//                 </div>
//               </div>

//               <div className="flex items-center gap-2 px-4 py-2.5">
//                 <button
//                   type="button"
//                   onClick={markAllRead}
//                   disabled={unreadCount === 0}
//                   className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
//                 >
//                   <Check size={12} />
//                   Mark all read
//                 </button>

//                 <button
//                   type="button"
//                   onClick={clearAllNotifications}
//                   disabled={notifications.length === 0}
//                   className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
//                 >
//                   <Trash2 size={12} />
//                   Clear all
//                 </button>
//               </div>

//               <div className="max-h-[320px] overflow-y-auto">
//                 {notifications.length === 0 ? (
//                   <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
//                     <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-white/5">
//                       <Bell
//                         size={20}
//                         className="text-zinc-400"
//                       />
//                     </div>

//                     <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
//                       All caught up!
//                     </p>

//                     <p className="mt-1 text-xs text-zinc-500">
//                       You have no notifications right now.
//                     </p>
//                   </div>
//                 ) : (
//                   notifications.map((notification) => (
//                     <button
//                       key={notification.id}
//                       type="button"
//                       onClick={() =>
//                         markNotificationRead(notification.id)
//                       }
//                       className={`relative flex w-full gap-3 border-b border-black/[0.04] px-4 py-3 text-left transition hover:bg-zinc-50 dark:border-white/[0.04] dark:hover:bg-white/[0.03] ${
//                         !notification.read
//                           ? "bg-zinc-50 dark:bg-white/[0.025]"
//                           : "bg-white dark:bg-[#141519]"
//                       }`}
//                     >
//                       <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
//                         <AlertTriangle
//                           size={16}
//                           className="text-amber-500"
//                         />
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center justify-between gap-2">
//                           <p className="truncate text-[12px] font-bold text-zinc-800 dark:text-zinc-100">
//                             {notification.title}
//                           </p>

//                           {!notification.read && (
//                             <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
//                           )}
//                         </div>

//                         <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//                           {notification.message}
//                         </p>

//                         <p className="mt-1.5 text-[10px] text-zinc-400 dark:text-zinc-500">
//                           {notification.time}
//                         </p>
//                       </div>
//                     </button>
//                   ))
//                 )}
//               </div>

//               <div className="border-t border-black/[0.06] px-4 py-3 text-center dark:border-white/[0.06]">
//                 <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
//                   {notifications.length === 0
//                     ? "No notifications"
//                     : `All ${notifications.length} notification${
//                         notifications.length !== 1 ? "s" : ""
//                       } shown`}
//                 </p>
//               </div>
//             </motion.div>
//           )}
//         </div>

//         {/* PAGE-SPECIFIC ACTIONS */}

//         <div
//           className={`hidden items-center gap-2 ${
//             isKbDetail ? "xl:flex" : "sm:flex"
//           }`}
//         >
//           {renderAction()}
//         </div>
//       </div>

//       </div>

//       {/* POPOVERS */}

//       <AnimatePresence>
//         {tourOpen && cfg.tour && (
//           <TourPopover
//             name={cfg.tour}
//             onLater={closeTour}
//             onStart={startTour}
//           />
//         )}

//         {nudgeOpen && (
//           <NudgePopover
//             onClose={closeNudge}
//             onYes={() => {
//               closeNudge();

//               window.dispatchEvent(
//                 new CustomEvent("ask-Jeeva-open", {
//                   detail: {
//                     prompt: "Help me import a contact list",
//                   },
//                 })
//               );
//             }}
//           />
//         )}
//       </AnimatePresence>
//     </motion.header>

//     {/* MOBILE ACTION ROW (scrolls away with the page) */}
//     {(cfg.action || Number.isFinite(headerCredits)) && (
//       <div
//         className={`flex items-center gap-2 border-b border-black/5 bg-white/60 px-3 py-2 ${
//           isKbDetail ? "xl:hidden" : "sm:hidden"
//         } dark:border-white/5 dark:bg-[#080a0d]/60 ${
//           isKbDetail
//             ? "flex-wrap [&>*]:shrink-0"
//             : isKb
//             ? "flex-nowrap"
//             : "overflow-x-auto [&>*]:shrink-0"
//         }`}
//       >
//         {/* Knowledge Base: page actions come first */}
//         {isKb && renderAction(true)}

//         {Number.isFinite(headerCredits) && (
//           <button
//             type="button"
//             onClick={() => navigate("/billing")}
//             className={`${outlineBtn} shrink-0 ${
//               isKbDetail ? "sm:hidden" : ""
//             }`}
//           >
//             <Coins size={14} className="text-cyan-500" />
//             <span>
//               {headerCredits.toLocaleString("en-IN", {
//                 maximumFractionDigits: 3,
//               })}
//             </span>
//           </button>
//         )}

//         <button
//           type="button"
//           onClick={emit("ask-Jeeva-open")}
//           aria-label="Ask Jeeva"
//           className={`${outlineBtn} shrink-0 !border-cyan-400/30 !bg-cyan-400/10 !text-cyan-600 dark:!text-cyan-400 ${
//             isKb ? "w-9 justify-center !px-0" : ""
//           } ${isKbDetail ? "sm:hidden" : ""}`}
//         >
//           <Sparkles size={14} />
//           <span className={isKb ? "sr-only" : ""}>Ask Jeeva</span>
//         </button>

//         {!isKb && renderAction(true)}
//       </div>
//     )}
//     </>
//   );
// }

// import React, {
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";

// import {
//   Bell,
//   Plus,
//   Search,
//   Copy,
//   Check,
//   Info,
//   HelpCircle,
//   RefreshCw,
//   Trash2,
//   Filter,
//   Zap,
//   Sun,
//   Moon,
//   AlertTriangle,
//   Sparkles,
//   Compass,
//   X,
//   Coins,
//   History,
//   Download,
//   Menu,
// } from "lucide-react";

// import { useLocation, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import billingApi from "../pages/admin/billing/billingApi";
// import { normalizeRole } from "../utils/permissionModules";

// // ============================================================
// // SMALL HELPERS
// // ============================================================

// const emit = (name, detail) => () =>
//   window.dispatchEvent(new CustomEvent(name, { detail }));

// const lsGet = (key) => {
//   try {
//     return localStorage.getItem(key);
//   } catch {
//     return null;
//   }
// };

// const lsSet = (key, value) => {
//   try {
//     localStorage.setItem(key, value);
//   } catch {
//     // Ignore storage errors
//   }
// };

// const readStoredObject = (key) => {
//   try {
//     const value = localStorage.getItem(key);
//     return value ? JSON.parse(value) : null;
//   } catch {
//     return null;
//   }
// };

// // ============================================================
// // AUTHENTICATED USER
// // ============================================================

// function getAuthContext() {
//   const auth = readStoredObject("JeevaAI_auth") || {};
//   const authUser = auth.user || {};

//   const savedUser = readStoredObject("JeevaAI_user") || {};
//   const legacyUser = readStoredObject("user") || {};

//   const user = {
//     ...legacyUser,
//     ...savedUser,
//     ...authUser,
//   };

//   const role = normalizeRole(
//     auth.role || user.role || user.user_role
//   );

//   const fullName =
//     user.full_name ||
//     user.name ||
//     [user.first_name, user.last_name]
//       .filter(Boolean)
//       .join(" ") ||
//     user.email ||
//     "Guest User";

//   const organization =
//     user.organization_name ||
//     user.organization ||
//     user.organizationName ||
//     auth.organization ||
//     user.company ||
//     user.companyName ||
//     "JeevaAI";

//   // Do not assume client_id is a workspace ID.
//   // Use only an explicitly supplied workspace_id.
//   const workspaceId =
//     user.workspace_id ||
//     auth.workspace_id ||
//     null;

//   return {
//     user: {
//       ...user,
//       name: fullName,
//       role,
//       organization,
//     },
//     role,
//     organization,
//     workspaceId,
//   };
// }

// function useAuthenticatedUser() {
//   const [authContext, setAuthContext] = useState(() =>
//     getAuthContext()
//   );

//   useEffect(() => {
//     const updateAuth = () => {
//       setAuthContext(getAuthContext());
//     };

//     window.addEventListener("storage", updateAuth);
//     window.addEventListener("auth-updated", updateAuth);
//     window.addEventListener("JeevaAI-auth-changed", updateAuth);

//     return () => {
//       window.removeEventListener("storage", updateAuth);
//       window.removeEventListener("auth-updated", updateAuth);
//       window.removeEventListener(
//         "JeevaAI-auth-changed",
//         updateAuth
//       );
//     };
//   }, []);

//   return authContext;
// }

// // ============================================================
// // META COUNTS
// // ============================================================

// /*
// Pages can publish counts like:

// window.__agentsMeta = { total: 1 };

// window.dispatchEvent(
//   new CustomEvent("agents-meta", {
//     detail: { total: 1 }
//   })
// );
// */

// function useMeta(key) {
//   const globalKey = `__${key}Meta`;

//   const [meta, setMeta] = useState(
//     () =>
//       (typeof window !== "undefined" && window[globalKey]) || {}
//   );

//   useEffect(() => {
//     const onMeta = (event) => {
//       setMeta({
//         ...(event.detail || window[globalKey] || {}),
//       });
//     };

//     window.addEventListener(`${key}-meta`, onMeta);

//     return () => {
//       window.removeEventListener(`${key}-meta`, onMeta);
//     };
//   }, [key, globalKey]);

//   return meta;
// }

// const countText = (total, singular, plural, fallback) => {
//   if (typeof total !== "number") return fallback;

//   return `${total} ${total === 1 ? singular : plural}`;
// };

// // ============================================================
// // ROUTE CONFIG
// // ============================================================

// function useRouteConfig(meta, role) {
//   const { pathname: raw } = useLocation();

//   const pathname =
//     raw.length > 1 ? raw.replace(/\/+$/, "") : raw;

//   const isSuperadmin = role === "superadmin";
//   const isAdmin = role === "admin";
//   const isUser = role === "user";

//   const isDashboard =
//     pathname === "/dashboard" ||
//     pathname === "/superadmin/dashboard" ||
//     pathname === "/admin/dashboard" ||
//     pathname === "/user/dashboard";

//   const dashboardTitles = {
//     superadmin: "Superadmin Dashboard",
//     admin: "Admin Dashboard",
//     user: "Dashboard",
//   };

//   const base = {
//     title: "Dashboard",
//     subtitle: "Overview of your voice AI platform",
//     search: true,
//     action: null,
//     tour: null,
//     nudge: false,
//     askDot: false,
//     kind: "default",
//   };

//   // ==========================================================
//   // DASHBOARDS
//   // ==========================================================

//   if (isDashboard) {
//     return {
//       ...base,
//       title: dashboardTitles[role] || "Dashboard",
//       subtitle:
//         isSuperadmin
//           ? "Monitor and manage the entire Ravan AI platform"
//           : isAdmin
//           ? "Manage your organization and voice AI operations"
//           : "Your voice AI workspace overview",
//       action: isAdmin ? "new-agent" : null,
//     };
//   }

//   // ==========================================================
//   // SUPERADMIN MODULES
//   // ==========================================================

//   if (isSuperadmin) {
//     // Organizations
//     if (
//       pathname === "/superadmin/organizations" ||
//       pathname.startsWith("/superadmin/organizations/")
//     ) {
//       const isDetail =
//         pathname !== "/superadmin/organizations";

//       return {
//         ...base,
//         title: isDetail
//           ? "Organization Details"
//           : "Organizations",
//         subtitle: isDetail
//           ? "View organization information and account activity"
//           : "Manage all organizations registered on the platform",
//         search: true,
//         action: null,
//         kind: isDetail ? "organization-detail" : "organizations",
//       };
//     }

//     // Platform Users
//     if (
//       pathname === "/superadmin/users" ||
//       pathname.startsWith("/superadmin/users/")
//     ) {
//       const isDetail = pathname !== "/superadmin/users";

//       return {
//         ...base,
//         title: isDetail ? "User Details" : "Platform Users",
//         subtitle: isDetail
//           ? "Review platform user information and permissions"
//           : "Manage users and their platform access",
//         search: true,
//         action: null,
//         kind: isDetail ? "user-detail" : "platform-users",
//       };
//     }

//     // Credits
//     if (pathname === "/superadmin/credits") {
//       return {
//         ...base,
//         title: "Credits",
//         subtitle:
//           "Manage organization credits, balances and usage",
//         search: false,
//         action: null,
//         kind: "platform-credits",
//       };
//     }

//     // Transactions
//     if (pathname === "/superadmin/transactions") {
//       return {
//         ...base,
//         title: "Transactions",
//         subtitle:
//           "Monitor credit transactions across organizations",
//         search: false,
//         action: null,
//         kind: "platform-transactions",
//       };
//     }

//     // Platform Analytics
//     if (
//       pathname === "/superadmin/analytics" ||
//       pathname.startsWith("/superadmin/analytics/")
//     ) {
//       return {
//         ...base,
//         title: "Platform Analytics",
//         subtitle:
//           "Analyze platform performance and organization activity",
//         search: false,
//         action: null,
//         kind: "platform-analytics",
//       };
//     }

//     // Audit Logs
//     if (pathname === "/superadmin/audit-logs") {
//       return {
//         ...base,
//         title: "Audit Logs",
//         subtitle:
//           "Monitor administrative actions and platform activity",
//         search: false,
//         action: null,
//         kind: "audit-logs",
//       };
//     }

//     // Superadmin Profile
//     if (
//       pathname === "/superadmin/profile" ||
//       pathname === "/profile"
//     ) {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your Superadmin account information",
//         search: false,
//         action: null,
//         kind: "superadmin-profile",
//       };
//     }

//     // Superadmin Settings
//     if (pathname === "/superadmin/settings") {
//       return {
//         ...base,
//         title: "Platform Settings",
//         subtitle: "Manage platform-level settings",
//         search: false,
//         action: null,
//         kind: "platform-settings",
//       };
//     }
//   }

//   // ==========================================================
//   // ADMIN MODULES
//   // ==========================================================

//   if (isAdmin) {
//     // Organization
//     if (
//       pathname === "/organization" ||
//       pathname === "/admin/organization" ||
//       pathname === "/admin/organizations"
//     ) {
//       return {
//         ...base,
//         title: "Organization",
//         subtitle:
//           "Manage your organization profile and configuration",
//         search: false,
//         action: null,
//         kind: "organization",
//       };
//     }

//     // Users
//     if (
//       pathname === "/users" ||
//       pathname === "/admin/users"
//     ) {
//       return {
//         ...base,
//         title: "Users",
//         subtitle:
//           "Manage organization users and their access permissions",
//         search: true,
//         action: null,
//         kind: "users",
//       };
//     }

//     // Agents
//     if (pathname === "/agents") {
//       return {
//         ...base,
//         title: "Agents",
//         subtitle: countText(
//           meta.agents.total,
//           "total agent",
//           "total agents",
//           "Manage your voice AI agents"
//         ),
//         search: true,
//         action: "new-agent",
//         kind: "agents",
//       };
//     }

//     if (
//       pathname === "/agents/create" ||
//       pathname === "/agents/new"
//     ) {
//       return {
//         ...base,
//         title: "Create Agent",
//         subtitle: "Build a new AI assistant",
//         search: false,
//         action: null,
//         kind: "agent-create",
//       };
//     }

//     if (pathname.startsWith("/agents/")) {
//       return {
//         ...base,
//         title: "Agent Details",
//         subtitle: "View and manage your AI agent",
//         search: false,
//         action: null,
//         kind: "agent-detail",
//       };
//     }

//     // Knowledge Base
//     if (pathname === "/knowledge-base") {
//       return {
//         ...base,
//         title: "Knowledge Base",
//         subtitle: countText(
//           meta.kb.total,
//           "knowledge base",
//           "knowledge bases",
//           "Manage your knowledge bases and sources"
//         ),
//         search: true,
//         action: "kb-create",
//         kind: "kb-list",
//       };
//     }

//     if (pathname.startsWith("/knowledge-base/")) {
//       return {
//         ...base,
//         title:
//           meta.kb.name ||
//           pathname.split("/").filter(Boolean)[1] ||
//           "Knowledge Base",
//         subtitle: "Manage knowledge base sources and settings",
//         search: false,
//         action: "kb-detail",
//         kind: "kb-detail",
//       };
//     }

//     // Functions
//     if (
//       pathname === "/functions" ||
//       pathname.startsWith("/functions/")
//     ) {
//       return {
//         ...base,
//         title: "Functions",
//         subtitle:
//           "Manage custom functions and agent capabilities",
//         search: true,
//         action: null,
//         kind: "functions",
//       };
//     }

//     // Inbound
//     if (
//       pathname === "/inbound" ||
//       pathname === "/inbound-calls"
//     ) {
//       return {
//         ...base,
//         title: "Inbound Calls",
//         subtitle:
//           "Manage inbound call routing and dispatch rules",
//         search: false,
//         action: null,
//         kind: "inbound",
//       };
//     }

//     // Outbound / Campaigns
//     if (
//       pathname === "/outbound" ||
//       pathname === "/campaigns"
//     ) {
//       return {
//         ...base,
//         title:
//           pathname === "/outbound" ? "Outbound" : "Campaigns",
//         subtitle: countText(
//           meta.campaigns.total,
//           "total campaign",
//           "total campaigns",
//           "Manage your outbound campaigns"
//         ),
//         search: true,
//         action: "new-campaign",
//         kind: "campaigns",
//       };
//     }

//     if (
//       pathname === "/outbound/new" ||
//       pathname === "/campaigns/new"
//     ) {
//       return {
//         ...base,
//         title: "New Campaign",
//         subtitle: "Create a new outbound campaign",
//         search: false,
//         action: null,
//         kind: "campaign-create",
//       };
//     }

//     if (
//       pathname.startsWith("/outbound/") ||
//       pathname.startsWith("/campaigns/")
//     ) {
//       return {
//         ...base,
//         title: "Campaign Details",
//         subtitle: "View and manage your campaign",
//         search: false,
//         action: null,
//         kind: "campaign-detail",
//       };
//     }

//     // Contacts
//     if (pathname === "/contacts") {
//       return {
//         ...base,
//         title: "Contacts",
//         subtitle:
//           "Manage your global contact list and campaign assignments",
//         search: false,
//         action: null,
//         nudge: true,
//         askDot: true,
//         kind: "contacts",
//       };
//     }

//     // Calls
//     if (
//       pathname === "/calls" ||
//       pathname === "/call-sessions"
//     ) {
//       return {
//         ...base,
//         title: "All Calls History",
//         subtitle: countText(
//           meta.calls.total,
//           "call total",
//           "calls total",
//           "Review call logs and recordings"
//         ),
//         search: true,
//         action: "calls",
//         tour: "Call history",
//         kind: "calls",
//       };
//     }

//     // Integrations
//     if (
//       pathname === "/integrations" ||
//       pathname.startsWith("/integrations/")
//     ) {
//       return {
//         ...base,
//         title: "Integrations",
//         subtitle:
//           "Connect and manage external tools that power your agents",
//         search: false,
//         action: null,
//         tour: "Integrations",
//         askDot: true,
//         kind: "integrations",
//       };
//     }

//     // Phone Numbers
//     if (
//       pathname === "/phone-numbers" ||
//       pathname === "/phone-number"
//     ) {
//       return {
//         ...base,
//         title: "Phone Numbers",
//         subtitle:
//           "Connect a provider, buy numbers, and route calls to AI agents",
//         search: false,
//         action: null,
//         tour: "Phone numbers",
//         askDot: true,
//         kind: "phone-numbers",
//       };
//     }

//     // Analytics
//     if (
//       pathname === "/analytics" ||
//       pathname.startsWith("/analytics/")
//     ) {
//       return {
//         ...base,
//         title: "Analytics",
//         subtitle:
//           "Track calls, performance, usage and agent activity",
//         search: false,
//         action: null,
//         kind: "analytics",
//       };
//     }

//     // Billing
//     if (pathname === "/billing") {
//       return {
//         ...base,
//         title: "Billing & Credits",
//         subtitle:
//           "Manage your organization's credits, plan and usage",
//         search: false,
//         action: null,
//         askDot: true,
//         kind: "billing",
//       };
//     }

//     // Webhooks
//     if (
//       pathname === "/webhooks" ||
//       pathname.startsWith("/webhooks/")
//     ) {
//       return {
//         ...base,
//         title: "Webhooks",
//         subtitle:
//           "Configure and manage webhook integrations",
//         search: true,
//         action: null,
//         kind: "webhooks",
//       };
//     }

//     // API Keys
//     if (
//       pathname === "/api-keys" ||
//       pathname.startsWith("/api-keys/")
//     ) {
//       return {
//         ...base,
//         title: "API Keys",
//         subtitle:
//           "Manage API credentials and access",
//         search: false,
//         action: null,
//         kind: "api-keys",
//       };
//     }

//     // Admin Profile
//     if (pathname === "/profile") {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your personal account information",
//         search: false,
//         action: null,
//         kind: "admin-profile",
//       };
//     }

//     // Admin Settings
//     if (pathname === "/settings") {
//       return {
//         ...base,
//         title: "Settings",
//         subtitle: "Manage your account preferences",
//         search: false,
//         action: null,
//         kind: "settings",
//       };
//     }
//   }

//   // ==========================================================
//   // USER MODULES
//   // ==========================================================

//   if (isUser) {
//     if (pathname === "/profile") {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your personal account information",
//         search: false,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-agents" ||
//       pathname === "/user/agents"
//     ) {
//       return {
//         ...base,
//         title: "My Agents",
//         subtitle: "View your available AI agents",
//         search: true,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-campaigns" ||
//       pathname === "/user/campaigns"
//     ) {
//       return {
//         ...base,
//         title: "My Campaigns",
//         subtitle: "View your campaign activity",
//         search: true,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-calls" ||
//       pathname === "/user/calls"
//     ) {
//       return {
//         ...base,
//         title: "My Calls",
//         subtitle: "Review your call history",
//         search: true,
//         action: null,
//       };
//     }
//   }

//   // ==========================================================
//   // SHARED FALLBACK ROUTES
//   // ==========================================================

//   if (pathname === "/settings") {
//     return {
//       ...base,
//       title: "Settings",
//       subtitle: "Manage your account preferences",
//       search: false,
//       action: null,
//     };
//   }

//   if (
//     pathname === "/self-learning" ||
//     pathname.startsWith("/self-learning/")
//   ) {
//     return {
//       ...base,
//       title: "Self Learning",
//       subtitle: "Review AI learning suggestions from call feedback",
//       search: false,
//       action: null,
//     };
//   }

//   if (pathname === "/profile") {
//     return {
//       ...base,
//       title: "Profile",
//       subtitle: "Manage your profile information",
//       search: false,
//       action: null,
//     };
//   }

//   return base;
// }

// // ============================================================
// // SHARED STYLES
// // ============================================================

// const outlineBtn =
//   "inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-black/10 bg-white px-3 text-[13px] font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/5";

// const primaryBtn =
//   "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-400 px-5 max-sm:px-3 text-[14px] font-semibold text-slate-950 shadow-[0_0_0_1px_rgba(34,211,238,0.25)] transition hover:bg-cyan-300";

// const iconBtn =
//   "relative flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-black/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100";

// const Dot = () => (
//   <span className="absolute right-1 top-1 h-[7px] w-[7px] rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
// );

// // ============================================================
// // TOUR POPOVER
// // ============================================================

// function TourPopover({ name, onLater, onStart }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -6 }}
//       transition={{ duration: 0.18 }}
//       className="absolute right-3 top-[calc(100%+10px)] z-50 w-[320px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-4 shadow-2xl sm:right-6 dark:bg-[#15161A]"
//     >
//       <span className="absolute -top-1.5 right-14 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[150px] dark:bg-[#15161A]" />

//       <button
//         type="button"
//         aria-label="Close"
//         onClick={onLater}
//         className="absolute right-3 top-3 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
//       >
//         <X size={15} />
//       </button>

//       <div className="flex gap-3">
//         <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-500">
//           <Compass size={16} />
//         </div>

//         <div className="min-w-0 pr-4">
//           <p className="text-[14px] font-bold text-zinc-900 dark:text-zinc-50">
//             New to {name}?
//           </p>

//           <p className="mt-1.5 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//             A step-by-step tour shows how this page works, from
//             start to finish. Look for Guide me buttons for the
//             details of each part.
//           </p>
//         </div>
//       </div>

//       <div className="mt-4 flex items-center justify-end gap-2">
//         <button
//           type="button"
//           onClick={onLater}
//           className="rounded-lg px-3 py-1.5 text-[12px] font-medium text-zinc-500 transition hover:text-zinc-800 dark:hover:text-zinc-200"
//         >
//           Later
//         </button>

//         <button
//           type="button"
//           onClick={onStart}
//           className="rounded-lg bg-cyan-400 px-3.5 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
//         >
//           Start the tour
//         </button>
//       </div>
//     </motion.div>
//   );
// }

// // ============================================================
// // NUDGE POPOVER
// // ============================================================

// function NudgePopover({ onClose, onYes }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -6 }}
//       transition={{ duration: 0.18 }}
//       className="absolute right-3 top-[calc(100%+6px)] z-50 w-[250px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-3.5 shadow-2xl sm:right-[250px] dark:bg-[#15161A]"
//     >
//       <span className="absolute -top-1.5 right-8 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[70px] dark:bg-[#15161A]" />

//       <button
//         type="button"
//         aria-label="Close"
//         onClick={onClose}
//         className="absolute right-2.5 top-2.5 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
//       >
//         <X size={14} />
//       </button>

//       <p className="pr-5 text-[13px] font-medium leading-snug text-zinc-800 dark:text-zinc-100">
//         No contacts yet — want help importing a list?
//       </p>

//       <button
//         type="button"
//         onClick={onYes}
//         className="mt-3 rounded-lg bg-cyan-400 px-3 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
//       >
//         Yes, help me
//       </button>
//     </motion.div>
//   );
// }

// // ============================================================
// // HEADER
// // ============================================================

// export default function Header({
//   onThemeToggle,
//   theme,
//   credits = null,
//   workspaceId,
//   onMenuClick,
// }) {
//   // ==========================================================
//   // AUTH
//   // ==========================================================

//   const authContext = useAuthenticatedUser();

//   const user = authContext.user;
//   const role = authContext.role;

//   const currentWorkspaceId =
//     workspaceId || authContext.workspaceId || null;

//   // ==========================================================
//   // META
//   // ==========================================================

//   const meta = {
//     agents: useMeta("agents"),
//     kb: useMeta("kb"),
//     campaigns: useMeta("campaigns"),
//     calls: useMeta("calls"),
//   };

//   const cfg = useRouteConfig(meta, role);

//   const { pathname } = useLocation();
//   const navigate = useNavigate();

//   // Knowledge Base pages get their own header layout
//   const isKb =
//     cfg.action === "kb-create" || cfg.action === "kb-detail";
//   const isKbDetail = cfg.action === "kb-detail";

//   // ==========================================================
//   // CREDIT BALANCE
//   // ==========================================================

//   const [headerCredits, setHeaderCredits] = useState(
//     Number.isFinite(Number(credits)) ? Number(credits) : null
//   );

//   useEffect(() => {
//     let isMounted = true;

//     const fetchCreditBalance = async () => {
//       // The Admin balance endpoint resolves the logged-in
//       // user's organization automatically.
//       if (role !== "admin") {
//         if (isMounted && Number.isFinite(Number(credits))) {
//           setHeaderCredits(Number(credits));
//         }
//         return;
//       }

//       try {
//         const response = await billingApi.getBalance();

//         const data =
//           response && response.data
//             ? response.data
//             : response;

//         if (
//           isMounted &&
//           data &&
//           data.credit_balance !== undefined &&
//           data.credit_balance !== null
//         ) {
//           setHeaderCredits(Number(data.credit_balance));
//         }
//       } catch (error) {
//         console.error(
//           "Failed to fetch header credit balance:",
//           error
//         );
//       }
//     };

//     fetchCreditBalance();

//     return () => {
//       isMounted = false;
//     };
//   }, [pathname, role, credits]);

//   const [copied, setCopied] = useState(false);

//   // ==========================================================
//   // SEARCH
//   // ==========================================================

//   const [searchOpen, setSearchOpen] = useState(false);
//   const [query, setQuery] = useState("");

//   const searchRef = useRef(null);

//   useEffect(() => {
//     setSearchOpen(false);
//     setQuery("");
//   }, [pathname]);

//   useEffect(() => {
//     if (searchOpen) {
//       searchRef.current?.focus();
//     }
//   }, [searchOpen]);

//   useEffect(() => {
//     const onKey = (event) => {
//       if (
//         (event.metaKey || event.ctrlKey) &&
//         event.key.toLowerCase() === "k" &&
//         cfg.search
//       ) {
//         event.preventDefault();
//         setSearchOpen((previous) => !previous);
//       }
//     };

//     window.addEventListener("keydown", onKey);

//     return () => {
//       window.removeEventListener("keydown", onKey);
//     };
//   }, [cfg.search]);

//   // ==========================================================
//   // TOUR + NUDGE
//   // ==========================================================

//   const [pillDismissed, setPillDismissed] = useState(
//     () => lsGet("Jeeva_tour_pill_dismissed") === "1"
//   );

//   const tourKey = `Jeeva_tour_seen:${pathname}`;
//   const nudgeKey = `Jeeva_nudge_seen:${pathname}`;

//   const [tourOpen, setTourOpen] = useState(false);
//   const [nudgeOpen, setNudgeOpen] = useState(false);

//   useEffect(() => {
//     setTourOpen(
//       !!cfg.tour && lsGet(tourKey) !== "1"
//     );

//     setNudgeOpen(
//       cfg.nudge && lsGet(nudgeKey) !== "1"
//     );
//   }, [
//     pathname,
//     cfg.tour,
//     cfg.nudge,
//     tourKey,
//     nudgeKey,
//   ]);

//   const closeTour = () => {
//     lsSet(tourKey, "1");
//     setTourOpen(false);
//   };

//   const startTour = useCallback(() => {
//     lsSet(tourKey, "1");
//     setTourOpen(false);

//     window.dispatchEvent(
//       new CustomEvent("start-tour", {
//         detail: { path: pathname },
//       })
//     );
//   }, [tourKey, pathname]);

//   const closeNudge = () => {
//     lsSet(nudgeKey, "1");
//     setNudgeOpen(false);
//   };

//   const dismissPill = (event) => {
//     event.stopPropagation();

//     lsSet("Jeeva_tour_pill_dismissed", "1");
//     setPillDismissed(true);
//   };

//   const showTourPill =
//     !pillDismissed && !tourOpen;

//   // ==========================================================
//   // NOTIFICATIONS
//   // ==========================================================

//   // Real notifications will be connected after the backend
//   // notification endpoints are confirmed.
//   const [notifications, setNotifications] = useState([]);

//   const [notificationOpen, setNotificationOpen] =
//     useState(false);

//   const notificationRef = useRef(null);

//   const unreadCount = notifications.filter(
//     (notification) => !notification.read
//   ).length;

//   const markAllRead = () => {
//     setNotifications((previous) =>
//       previous.map((notification) => ({
//         ...notification,
//         read: true,
//       }))
//     );
//   };

//   const clearAllNotifications = () => {
//     setNotifications([]);
//   };

//   const markNotificationRead = (id) => {
//     setNotifications((previous) =>
//       previous.map((notification) =>
//         notification.id === id
//           ? { ...notification, read: true }
//           : notification
//       )
//     );
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         notificationRef.current &&
//         !notificationRef.current.contains(event.target)
//       ) {
//         setNotificationOpen(false);
//       }
//     };

//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         setNotificationOpen(false);
//         setSearchOpen(false);
//       }
//     };

//     document.addEventListener(
//       "mousedown",
//       handleClickOutside
//     );

//     document.addEventListener(
//       "keydown",
//       handleEscape
//     );

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleClickOutside
//       );

//       document.removeEventListener(
//         "keydown",
//         handleEscape
//       );
//     };
//   }, []);

//   // ==========================================================
//   // COPY WORKSPACE ID
//   // ==========================================================

//   const handleCopyWorkspaceId = async () => {
//     if (!currentWorkspaceId) return;

//     try {
//       if (!navigator.clipboard?.writeText) {
//         throw new Error("Clipboard is not available");
//       }

//       await navigator.clipboard.writeText(
//         String(currentWorkspaceId)
//       );

//       setCopied(true);

//       window.setTimeout(() => {
//         setCopied(false);
//       }, 1400);
//     } catch (error) {
//       console.error("Unable to copy workspace ID:", error);
//     }
//   };

//   // ==========================================================
//   // PAGE ACTIONS
//   // ==========================================================

//   const renderAction = (mobileRow = false) => {
//     const labelCls = mobileRow ? "" : "hidden sm:inline";
//     const lgLabelCls = mobileRow ? "" : "hidden lg:inline";
//     const clearCacheHide = mobileRow ? "" : "max-sm:hidden";

//     // Knowledge Base detail has 5 buttons, so in the header they are
//     // icon-only (labels appear only on very wide screens). This stops
//     // the right side from overlapping the page title.
//     const kbWideLabel = mobileRow
//       ? ""
//       : "hidden min-[1800px]:inline";

//     switch (cfg.action) {
//       case "new-agent":
//         return (
//           <button
//             type="button"
//             onClick={() => navigate("/agents/create")}
//             aria-label="New Agent"
//             className={primaryBtn}
//           >
//             <Plus size={16} strokeWidth={2.4} />
//             <span className={labelCls}>
//               New Agent
//             </span>
//           </button>
//         );

//       case "new-campaign":
//         return (
//           <button
//             type="button"
//             onClick={() => navigate("/outbound/new")}
//             aria-label="New Campaign"
//             className={primaryBtn}
//           >
//             <Plus size={16} strokeWidth={2.4} />
//             <span className={labelCls}>
//               New Campaign
//             </span>
//           </button>
//         );

//       case "kb-create":
//         return (
//           <>
//             <button
//               type="button"
//               aria-label="Guide"
//               onClick={startTour}
//               className={`${iconBtn} !text-cyan-500 ${
//                 mobileRow ? "shrink-0" : ""
//               }`}
//             >
//               <Compass size={16} />
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-create")}
//               aria-label="Create Knowledge Base"
//               className={`${primaryBtn} ${
//                 mobileRow
//                   ? "order-first min-w-0 flex-1 justify-center !px-3"
//                   : ""
//               }`}
//             >
//               <Plus size={16} strokeWidth={2.4} />
//               <span className={labelCls}>
//                 {mobileRow ? (
//                   <>
//                     <span className="max-[419px]:hidden">
//                       Create Knowledge Base
//                     </span>
//                     <span className="min-[420px]:hidden">Create</span>
//                   </>
//                 ) : (
//                   "Create Knowledge Base"
//                 )}
//               </span>
//             </button>
//           </>
//         );

//       case "kb-detail":
//         return (
//           <div
//             className={
//               mobileRow
//                 ? "contents"
//                 : "flex items-center gap-1.5 sm:gap-2"
//             }
//           >
//             <button
//               type="button"
//               onClick={emit("kb-refresh")}
//               aria-label="Refresh"
//               title="Refresh"
//               className={outlineBtn}
//             >
//               <RefreshCw size={14} />
//               <span className={kbWideLabel}>
//                 Refresh
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-clear-cache")}
//               aria-label="Clear cache"
//               title="Clear cache"
//               className={`${outlineBtn} ${clearCacheHide}`}
//             >
//               <Zap size={14} />
//               <span className={kbWideLabel}>
//                 Clear cache
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-exclusions")}
//               aria-label="Exclusions"
//               title="Exclusions"
//               className={outlineBtn}
//             >
//               <Filter size={14} />
//               <span className={mobileRow ? "" : kbWideLabel}>
//                 Exclusions
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-delete")}
//               aria-label="Delete"
//               title="Delete"
//               className={`${outlineBtn} hover:!border-red-200 hover:!bg-red-50 hover:!text-red-500 dark:hover:!border-red-500/30 dark:hover:!bg-red-500/10 dark:hover:!text-red-400`}
//             >
//               <Trash2 size={14} />
//               <span className={mobileRow ? "" : kbWideLabel}>
//                 Delete
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-add-source")}
//               aria-label="Add Source"
//               className={`${primaryBtn} !h-9 !px-3 sm:!px-4 !text-[13px] ${
//                 mobileRow ? "order-first" : ""
//               }`}
//             >
//               <Plus size={15} strokeWidth={2.6} />
//               <span className={labelCls}>Add Source</span>
//             </button>
//           </div>
//         );

//       case "calls":
//         return (
//           <div className="flex items-center gap-1.5 sm:gap-2">
//             <button
//               type="button"
//               onClick={emit("calls-refresh")}
//               aria-label="Refresh"
//               className={outlineBtn}
//             >
//               <RefreshCw size={14} />
//               <span className={lgLabelCls}>
//                 Refresh
//               </span>
//             </button>

//             <button
//               type="button"
//               aria-label="History"
//               onClick={emit("calls-history")}
//               className={`${outlineBtn} !px-2.5`}
//             >
//               <History size={15} />
//             </button>

//             <button
//               type="button"
//               aria-label="Guide"
//               onClick={startTour}
//               className={`${iconBtn} !text-cyan-500`}
//             >
//               <Compass size={16} />
//             </button>

//             {/* <button
//               type="button"
//               onClick={emit("calls-export")}
//               className={outlineBtn}
//             >
//               <Download size={14} />
//               <span className={lgLabelCls}>
//                 Export
//               </span>
//             </button> */}
//           </div>
//         );

//       default:
//         return null;
//     }
//   };

//   // ==========================================================
//   // JSX
//   // ==========================================================

//   return (
//     <>
//     <motion.header
//       initial={{ y: -18, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{
//         duration: 0.45,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className="sticky top-0 z-30 border-b border-black/10 bg-white/95 antialiased backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#080a0d]/95"
//     >
//       <div className="flex min-h-[56px] items-center justify-between gap-2 px-3 sm:min-h-[72px] sm:gap-4 sm:px-6">
//       {/* LEFT: MENU BUTTON (mobile) + TITLE + SUBTITLE */}

//       <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none sm:shrink-0">
//         <button
//           type="button"
//           onClick={onMenuClick}
//           aria-label="Open menu"
//           className={`${iconBtn} shrink-0 lg:hidden`}
//         >
//           <Menu size={20} />
//         </button>

//         <div className="min-w-0 flex-1 sm:flex-none">
//           <motion.h2
//             key={cfg.title}
//             initial={{ opacity: 0, y: 5 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.22 }}
//             className="flex min-w-0 items-center gap-2 text-[16px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
//           >
//             <span
//               className="max-w-full truncate sm:max-w-[280px]"
//               title={cfg.title}
//             >
//               {cfg.title}
//             </span>

//             <Info
//               size={14}
//               strokeWidth={2}
//               className="hidden shrink-0 text-zinc-400 sm:block dark:text-zinc-500"
//             />
//           </motion.h2>

//           <motion.div
//             key={`${cfg.title}-${cfg.subtitle}`}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.08 }}
//             className="mt-1 hidden items-center gap-2 text-[12px] text-zinc-600 sm:flex dark:text-zinc-400"
//           >
//             {cfg.subtitle && (
//               <>
//                 <span className="hidden sm:inline">
//                   {cfg.subtitle}
//                 </span>

//                 {currentWorkspaceId && (
//                   <span className="hidden text-zinc-400 sm:inline">
//                     ·
//                   </span>
//                 )}
//               </>
//             )}

//             <span className="max-w-[110px] truncate font-mono text-[11px] font-medium tracking-tight text-zinc-500 sm:max-w-none">
//               # {currentWorkspaceId || "Workspace ID unavailable"}
//             </span>

//             {currentWorkspaceId && (
//               <button
//                 type="button"
//                 aria-label="Copy workspace ID"
//                 onClick={handleCopyWorkspaceId}
//                 className="shrink-0 rounded p-0.5 text-zinc-400 transition-colors hover:bg-black/5 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-zinc-200"
//               >
//                 {copied ? (
//                   <Check
//                     size={11}
//                     className="text-emerald-500"
//                     strokeWidth={3}
//                   />
//                 ) : (
//                   <Copy size={11} />
//                 )}
//               </button>
//             )}
//           </motion.div>
//         </div>
//       </div>

//       {/* RIGHT */}

//       <div className="flex shrink-0 items-center justify-end gap-1 sm:min-w-0 sm:flex-1 sm:gap-2.5">
//         {/* SEARCH */}

//         {cfg.search && (
//           <AnimatePresence initial={false} mode="wait">
//             {searchOpen ? (
//               <motion.div
//                 key="search-open"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.15 }}
//                 className="fixed inset-x-3 top-3 z-50 flex h-11 items-center gap-2 rounded-lg border border-cyan-500/40 bg-white px-3 shadow-xl ring-2 ring-cyan-500/15 md:static md:inset-auto md:z-auto md:h-9 md:w-60 md:overflow-hidden md:shadow-none dark:bg-[#0D0F12]"
//               >
//                 <Search
//                   size={15}
//                   className="shrink-0 text-zinc-400"
//                 />

//                 <input
//                   ref={searchRef}
//                   value={query}
//                   onChange={(event) =>
//                     setQuery(event.target.value)
//                   }
//                   onKeyDown={(event) => {
//                     if (event.key === "Enter") {
//                       window.dispatchEvent(
//                         new CustomEvent("global-search", {
//                           detail: { query },
//                         })
//                       );
//                     }
//                   }}
//                   placeholder="Search..."
//                   aria-label="Search"
//                   className="min-w-0 flex-1 bg-transparent text-base font-medium text-zinc-800 outline-none placeholder:text-zinc-400 md:text-[13px] dark:text-zinc-100"
//                 />

//                 <kbd className="hidden rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-500 md:inline dark:border-white/10 dark:bg-white/5">
//                   Esc
//                 </kbd>

//                 <button
//                   type="button"
//                   aria-label="Close search"
//                   onClick={() => setSearchOpen(false)}
//                   className="shrink-0 text-zinc-400 md:hidden"
//                 >
//                   <X size={16} />
//                 </button>
//               </motion.div>
//             ) : (
//               <motion.button
//                 key="search-closed"
//                 type="button"
//                 aria-label="Search"
//                 onClick={() => setSearchOpen(true)}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 className={iconBtn}
//               >
//                 <Search size={17} />
//               </motion.button>
//             )}
//           </AnimatePresence>
//         )}

//         {/* CREDITS */}

//         {Number.isFinite(headerCredits) && (
//           <button
//             type="button"
//             onClick={() => navigate("/billing")}
//             title="View billing and credits"
//             className={`${
//               isKb ? "max-sm:hidden" : "hidden sm:inline-flex"
//             } ${outlineBtn}`}
//           >
//             <Coins size={14} className="text-cyan-500" />

//             <span>
//               {headerCredits.toLocaleString("en-IN", {
//                 maximumFractionDigits: 3,
//               })}
//               <span
//                 className={
//                   isKbDetail ? "max-[1799px]:hidden" : ""
//                 }
//               >
//                 {" "}
//                 credits
//               </span>
//             </span>
//           </button>
//         )}

//         {/* THEME */}

//         <button
//           type="button"
//           onClick={onThemeToggle}
//           aria-label="Toggle Theme"
//           className="hidden h-9 w-9 items-center justify-center rounded-lg border border-black/10 bg-white text-zinc-500 transition hover:bg-zinc-50 hover:text-zinc-800 sm:flex dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100"
//         >
//           {theme === "dark" ? (
//             <Moon size={16} />
//           ) : (
//             <Sun size={16} />
//           )}
//         </button>

//         {/* ASK Jeeva */}

//         <button
//           type="button"
//           onClick={emit("ask-Jeeva-open")}
//           aria-label="Ask Jeeva"
//           title="Ask Jeeva"
//           className={`relative hidden h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 sm:inline-flex dark:text-cyan-400 ${
//             isKbDetail
//               ? "max-[1799px]:w-9 max-[1799px]:justify-center max-[1799px]:!px-0"
//               : ""
//           }`}
//         >
//           <Sparkles size={14} />
//           <span
//             className={
//               isKbDetail ? "max-[1799px]:sr-only" : ""
//             }
//           >
//             Ask Jeeva
//           </span>

//           {cfg.askDot && (
//             <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
//           )}
//         </button>

//         {/* TAKE THE TOUR */}

//         {showTourPill && (
//           <button
//             type="button"
//             onClick={startTour}
//             className={`hidden h-9 items-center gap-2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-cyan-400/10 pl-3 pr-2 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 dark:text-cyan-400 ${
//               isKbDetail
//                 ? "min-[1800px]:inline-flex"
//                 : "xl:inline-flex"
//             }`}
//           >
//             <Compass size={14} />

//             <span>Take the tour</span>

//             <span
//               role="button"
//               aria-label="Dismiss tour"
//               onClick={dismissPill}
//               className="ml-0.5 rounded-full p-0.5 text-cyan-500/70 transition hover:bg-cyan-400/20 hover:text-cyan-500"
//             >
//               <X size={12} />
//             </span>
//           </button>
//         )}

//         {/* HELP */}

//         <button
//           type="button"
//           aria-label="Help"
//           onClick={emit("open-help")}
//           className={`${iconBtn} max-sm:hidden`}
//         >
//           <HelpCircle size={17} />
//           <Dot />
//         </button>

//         {/* NOTIFICATIONS */}

//         <div className="sm:relative" ref={notificationRef}>
//           <button
//             type="button"
//             aria-label="Notifications"
//             aria-expanded={notificationOpen}
//             onClick={() =>
//               setNotificationOpen((previous) => !previous)
//             }
//             className={iconBtn}
//           >
//             <Bell size={17} />

//             {unreadCount > 0 && (
//               <span className="absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-bold text-slate-950 ring-2 ring-white dark:ring-[#080a0d]">
//                 {unreadCount > 9 ? "9+" : unreadCount}
//               </span>
//             )}
//           </button>

//           {notificationOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -8, scale: 0.97 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               transition={{ duration: 0.18 }}
//               className="absolute inset-x-3 top-[calc(100%+8px)] z-[100] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[340px] dark:border-white/10 dark:bg-[#141519]"
//             >
//               <div className="flex items-center justify-between border-b border-black/5 px-4 py-3 dark:border-white/[0.06]">
//                 <div className="flex items-center gap-2">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10">
//                     <Bell
//                       size={15}
//                       className="text-cyan-500"
//                     />
//                   </div>

//                   <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
//                     Notifications
//                   </span>

//                   {unreadCount > 0 && (
//                     <span className="flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-cyan-500 px-1 text-[10px] font-bold text-white">
//                       {unreadCount}
//                     </span>
//                   )}
//                 </div>
//               </div>

//               <div className="flex items-center gap-2 px-4 py-2.5">
//                 <button
//                   type="button"
//                   onClick={markAllRead}
//                   disabled={unreadCount === 0}
//                   className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
//                 >
//                   <Check size={12} />
//                   Mark all read
//                 </button>

//                 <button
//                   type="button"
//                   onClick={clearAllNotifications}
//                   disabled={notifications.length === 0}
//                   className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
//                 >
//                   <Trash2 size={12} />
//                   Clear all
//                 </button>
//               </div>

//               <div className="max-h-[320px] overflow-y-auto">
//                 {notifications.length === 0 ? (
//                   <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
//                     <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-white/5">
//                       <Bell
//                         size={20}
//                         className="text-zinc-400"
//                       />
//                     </div>

//                     <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
//                       All caught up!
//                     </p>

//                     <p className="mt-1 text-xs text-zinc-500">
//                       You have no notifications right now.
//                     </p>
//                   </div>
//                 ) : (
//                   notifications.map((notification) => (
//                     <button
//                       key={notification.id}
//                       type="button"
//                       onClick={() =>
//                         markNotificationRead(notification.id)
//                       }
//                       className={`relative flex w-full gap-3 border-b border-black/[0.04] px-4 py-3 text-left transition hover:bg-zinc-50 dark:border-white/[0.04] dark:hover:bg-white/[0.03] ${
//                         !notification.read
//                           ? "bg-zinc-50 dark:bg-white/[0.025]"
//                           : "bg-white dark:bg-[#141519]"
//                       }`}
//                     >
//                       <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
//                         <AlertTriangle
//                           size={16}
//                           className="text-amber-500"
//                         />
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center justify-between gap-2">
//                           <p className="truncate text-[12px] font-bold text-zinc-800 dark:text-zinc-100">
//                             {notification.title}
//                           </p>

//                           {!notification.read && (
//                             <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
//                           )}
//                         </div>

//                         <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//                           {notification.message}
//                         </p>

//                         <p className="mt-1.5 text-[10px] text-zinc-400 dark:text-zinc-500">
//                           {notification.time}
//                         </p>
//                       </div>
//                     </button>
//                   ))
//                 )}
//               </div>

//               <div className="border-t border-black/[0.06] px-4 py-3 text-center dark:border-white/[0.06]">
//                 <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
//                   {notifications.length === 0
//                     ? "No notifications"
//                     : `All ${notifications.length} notification${
//                         notifications.length !== 1 ? "s" : ""
//                       } shown`}
//                 </p>
//               </div>
//             </motion.div>
//           )}
//         </div>

//         {/* PAGE-SPECIFIC ACTIONS */}

//         <div
//           className={`hidden items-center gap-2 ${
//             isKbDetail ? "xl:flex" : "sm:flex"
//           }`}
//         >
//           {renderAction()}
//         </div>
//       </div>

//       </div>

//       {/* POPOVERS */}

//       <AnimatePresence>
//         {tourOpen && cfg.tour && (
//           <TourPopover
//             name={cfg.tour}
//             onLater={closeTour}
//             onStart={startTour}
//           />
//         )}

//         {nudgeOpen && (
//           <NudgePopover
//             onClose={closeNudge}
//             onYes={() => {
//               closeNudge();

//               window.dispatchEvent(
//                 new CustomEvent("ask-Jeeva-open", {
//                   detail: {
//                     prompt: "Help me import a contact list",
//                   },
//                 })
//               );
//             }}
//           />
//         )}
//       </AnimatePresence>
//     </motion.header>

//     {/* MOBILE ACTION ROW (scrolls away with the page) */}
//     {(cfg.action || Number.isFinite(headerCredits)) && (
//       <div
//         className={`flex items-center gap-2 border-b border-black/5 bg-white/60 px-3 py-2 ${
//           isKbDetail ? "xl:hidden" : "sm:hidden"
//         } dark:border-white/5 dark:bg-[#080a0d]/60 ${
//           isKbDetail
//             ? "flex-wrap [&>*]:shrink-0"
//             : isKb
//             ? "flex-nowrap"
//             : "overflow-x-auto [&>*]:shrink-0"
//         }`}
//       >
//         {/* Knowledge Base: page actions come first */}
//         {isKb && renderAction(true)}

//         {Number.isFinite(headerCredits) && (
//           <button
//             type="button"
//             onClick={() => navigate("/billing")}
//             className={`${outlineBtn} shrink-0 ${
//               isKbDetail ? "sm:hidden" : ""
//             }`}
//           >
//             <Coins size={14} className="text-cyan-500" />
//             <span>
//               {headerCredits.toLocaleString("en-IN", {
//                 maximumFractionDigits: 3,
//               })}
//             </span>
//           </button>
//         )}

//         <button
//           type="button"
//           onClick={emit("ask-Jeeva-open")}
//           aria-label="Ask Jeeva"
//           className={`${outlineBtn} shrink-0 !border-cyan-400/30 !bg-cyan-400/10 !text-cyan-600 dark:!text-cyan-400 ${
//             isKb ? "w-9 justify-center !px-0" : ""
//           } ${isKbDetail ? "sm:hidden" : ""}`}
//         >
//           <Sparkles size={14} />
//           <span className={isKb ? "sr-only" : ""}>Ask Jeeva</span>
//         </button>

//         {!isKb && renderAction(true)}
//       </div>
//     )}
//     </>
//   );
// }

// import React, {
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";

// import {
//   Bell,
//   Plus,
//   Search,
//   Copy,
//   Check,
//   Info,
//   HelpCircle,
//   RefreshCw,
//   Trash2,
//   Filter,
//   Zap,
//   Sun,
//   Moon,
//   AlertTriangle,
//   Sparkles,
//   Compass,
//   X,
//   Coins,
//   History,
//   Download,
//   Menu,
// } from "lucide-react";

// import { useLocation, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import billingApi from "../pages/admin/billing/billingApi";
// import { normalizeRole } from "../utils/permissionModules";

// // ============================================================
// // SMALL HELPERS
// // ============================================================

// const emit = (name, detail) => () =>
//   window.dispatchEvent(new CustomEvent(name, { detail }));

// const lsGet = (key) => {
//   try {
//     return localStorage.getItem(key);
//   } catch {
//     return null;
//   }
// };

// const lsSet = (key, value) => {
//   try {
//     localStorage.setItem(key, value);
//   } catch {
//     // Ignore storage errors
//   }
// };

// const readStoredObject = (key) => {
//   try {
//     const value = localStorage.getItem(key);
//     return value ? JSON.parse(value) : null;
//   } catch {
//     return null;
//   }
// };

// // ============================================================
// // AUTHENTICATED USER
// // ============================================================

// function getAuthContext() {
//   const auth = readStoredObject("JeevaAI_auth") || {};
//   const authUser = auth.user || {};

//   const savedUser = readStoredObject("JeevaAI_user") || {};
//   const legacyUser = readStoredObject("user") || {};

//   const user = {
//     ...legacyUser,
//     ...savedUser,
//     ...authUser,
//   };

//   const role = normalizeRole(
//     auth.role || user.role || user.user_role
//   );

//   const fullName =
//     user.full_name ||
//     user.name ||
//     [user.first_name, user.last_name]
//       .filter(Boolean)
//       .join(" ") ||
//     user.email ||
//     "Guest User";

//   const organization =
//     user.organization_name ||
//     user.organization ||
//     user.organizationName ||
//     auth.organization ||
//     user.company ||
//     user.companyName ||
//     "JeevaAI";

//   // Do not assume client_id is a workspace ID.
//   // Use only an explicitly supplied workspace_id.
//   const workspaceId =
//     user.workspace_id ||
//     auth.workspace_id ||
//     null;

//   return {
//     user: {
//       ...user,
//       name: fullName,
//       role,
//       organization,
//     },
//     role,
//     organization,
//     workspaceId,
//   };
// }

// function useAuthenticatedUser() {
//   const [authContext, setAuthContext] = useState(() =>
//     getAuthContext()
//   );

//   useEffect(() => {
//     const updateAuth = () => {
//       setAuthContext(getAuthContext());
//     };

//     window.addEventListener("storage", updateAuth);
//     window.addEventListener("auth-updated", updateAuth);
//     window.addEventListener("JeevaAI-auth-changed", updateAuth);

//     return () => {
//       window.removeEventListener("storage", updateAuth);
//       window.removeEventListener("auth-updated", updateAuth);
//       window.removeEventListener(
//         "JeevaAI-auth-changed",
//         updateAuth
//       );
//     };
//   }, []);

//   return authContext;
// }

// // ============================================================
// // META COUNTS
// // ============================================================

// /*
// Pages can publish counts like:

// window.__agentsMeta = { total: 1 };

// window.dispatchEvent(
//   new CustomEvent("agents-meta", {
//     detail: { total: 1 }
//   })
// );
// */

// function useMeta(key) {
//   const globalKey = `__${key}Meta`;

//   const [meta, setMeta] = useState(
//     () =>
//       (typeof window !== "undefined" && window[globalKey]) || {}
//   );

//   useEffect(() => {
//     const onMeta = (event) => {
//       setMeta({
//         ...(event.detail || window[globalKey] || {}),
//       });
//     };

//     window.addEventListener(`${key}-meta`, onMeta);

//     return () => {
//       window.removeEventListener(`${key}-meta`, onMeta);
//     };
//   }, [key, globalKey]);

//   return meta;
// }

// const countText = (total, singular, plural, fallback) => {
//   if (typeof total !== "number") return fallback;

//   return `${total} ${total === 1 ? singular : plural}`;
// };

// // ============================================================
// // ROUTE CONFIG
// // ============================================================

// function useRouteConfig(meta, role) {
//   const { pathname: raw } = useLocation();

//   const pathname =
//     raw.length > 1 ? raw.replace(/\/+$/, "") : raw;

//   const isSuperadmin = role === "superadmin";
//   const isAdmin = role === "admin";
//   const isUser = role === "user";

//   const isDashboard =
//     pathname === "/dashboard" ||
//     pathname === "/superadmin/dashboard" ||
//     pathname === "/admin/dashboard" ||
//     pathname === "/user/dashboard";

//   const dashboardTitles = {
//     superadmin: "Superadmin Dashboard",
//     admin: "Admin Dashboard",
//     user: "Dashboard",
//   };

//   const base = {
//     title: "Dashboard",
//     subtitle: "Overview of your voice AI platform",
//     search: true,
//     action: null,
//     tour: null,
//     nudge: false,
//     askDot: false,
//     kind: "default",
//   };

//   // ==========================================================
//   // DASHBOARDS
//   // ==========================================================

//   if (isDashboard) {
//     return {
//       ...base,
//       title: dashboardTitles[role] || "Dashboard",
//       subtitle:
//         isSuperadmin
//           ? "Monitor and manage the entire Ravan AI platform"
//           : isAdmin
//           ? "Manage your organization and voice AI operations"
//           : "Your voice AI workspace overview",
//       action: isAdmin ? "new-agent" : null,
//     };
//   }

//   // ==========================================================
//   // SUPERADMIN MODULES
//   // ==========================================================

//   if (isSuperadmin) {
//     // Organizations
//     if (
//       pathname === "/superadmin/organizations" ||
//       pathname.startsWith("/superadmin/organizations/")
//     ) {
//       const isDetail =
//         pathname !== "/superadmin/organizations";

//       return {
//         ...base,
//         title: isDetail
//           ? "Organization Details"
//           : "Organizations",
//         subtitle: isDetail
//           ? "View organization information and account activity"
//           : "Manage all organizations registered on the platform",
//         search: true,
//         action: null,
//         kind: isDetail ? "organization-detail" : "organizations",
//       };
//     }

//     // Platform Users
//     if (
//       pathname === "/superadmin/users" ||
//       pathname.startsWith("/superadmin/users/")
//     ) {
//       const isDetail = pathname !== "/superadmin/users";

//       return {
//         ...base,
//         title: isDetail ? "User Details" : "Platform Users",
//         subtitle: isDetail
//           ? "Review platform user information and permissions"
//           : "Manage users and their platform access",
//         search: true,
//         action: null,
//         kind: isDetail ? "user-detail" : "platform-users",
//       };
//     }

//     // Credits
//     if (pathname === "/superadmin/credits") {
//       return {
//         ...base,
//         title: "Credits",
//         subtitle:
//           "Manage organization credits, balances and usage",
//         search: false,
//         action: null,
//         kind: "platform-credits",
//       };
//     }

//     // Transactions
//     if (pathname === "/superadmin/transactions") {
//       return {
//         ...base,
//         title: "Transactions",
//         subtitle:
//           "Monitor credit transactions across organizations",
//         search: false,
//         action: null,
//         kind: "platform-transactions",
//       };
//     }

//     // Platform Analytics
//     if (
//       pathname === "/superadmin/analytics" ||
//       pathname.startsWith("/superadmin/analytics/")
//     ) {
//       return {
//         ...base,
//         title: "Platform Analytics",
//         subtitle:
//           "Analyze platform performance and organization activity",
//         search: false,
//         action: null,
//         kind: "platform-analytics",
//       };
//     }

//     // Audit Logs
//     if (pathname === "/superadmin/audit-logs") {
//       return {
//         ...base,
//         title: "Audit Logs",
//         subtitle:
//           "Monitor administrative actions and platform activity",
//         search: false,
//         action: null,
//         kind: "audit-logs",
//       };
//     }

//     // Superadmin Profile
//     if (
//       pathname === "/superadmin/profile" ||
//       pathname === "/profile"
//     ) {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your Superadmin account information",
//         search: false,
//         action: null,
//         kind: "superadmin-profile",
//       };
//     }

//     // Superadmin Settings
//     if (pathname === "/superadmin/settings") {
//       return {
//         ...base,
//         title: "Platform Settings",
//         subtitle: "Manage platform-level settings",
//         search: false,
//         action: null,
//         kind: "platform-settings",
//       };
//     }
//   }

//   // ==========================================================
//   // ADMIN MODULES
//   // ==========================================================

//   if (isAdmin) {
//     // Organization
//     if (
//       pathname === "/organization" ||
//       pathname === "/admin/organization" ||
//       pathname === "/admin/organizations"
//     ) {
//       return {
//         ...base,
//         title: "Organization",
//         subtitle:
//           "Manage your organization profile and configuration",
//         search: false,
//         action: null,
//         kind: "organization",
//       };
//     }

//     // Users
//     if (
//       pathname === "/users" ||
//       pathname === "/admin/users"
//     ) {
//       return {
//         ...base,
//         title: "Users",
//         subtitle:
//           "Manage organization users and their access permissions",
//         search: true,
//         action: null,
//         kind: "users",
//       };
//     }

//     // Agents
//     if (pathname === "/agents") {
//       return {
//         ...base,
//         title: "Agents",
//         subtitle: countText(
//           meta.agents.total,
//           "total agent",
//           "total agents",
//           "Manage your voice AI agents"
//         ),
//         search: true,
//         action: "new-agent",
//         kind: "agents",
//       };
//     }

//     if (
//       pathname === "/agents/create" ||
//       pathname === "/agents/new"
//     ) {
//       return {
//         ...base,
//         title: "Create Agent",
//         subtitle: "Build a new AI assistant",
//         search: false,
//         action: null,
//         kind: "agent-create",
//       };
//     }

//     if (pathname.startsWith("/agents/")) {
//       return {
//         ...base,
//         title: "Agent Details",
//         subtitle: "View and manage your AI agent",
//         search: false,
//         action: null,
//         kind: "agent-detail",
//       };
//     }

//     // Knowledge Base
//     if (pathname === "/knowledge-base") {
//       return {
//         ...base,
//         title: "Knowledge Base",
//         subtitle: countText(
//           meta.kb.total,
//           "knowledge base",
//           "knowledge bases",
//           "Manage your knowledge bases and sources"
//         ),
//         search: true,
//         action: "kb-create",
//         kind: "kb-list",
//       };
//     }

//     if (pathname.startsWith("/knowledge-base/")) {
//       return {
//         ...base,
//         title:
//           meta.kb.name ||
//           pathname.split("/").filter(Boolean)[1] ||
//           "Knowledge Base",
//         subtitle: "Manage knowledge base sources and settings",
//         search: false,
//         action: "kb-detail",
//         kind: "kb-detail",
//       };
//     }

//     // Functions
//     if (
//       pathname === "/functions" ||
//       pathname.startsWith("/functions/")
//     ) {
//       return {
//         ...base,
//         title: "Functions",
//         subtitle:
//           "Manage custom functions and agent capabilities",
//         search: true,
//         action: null,
//         kind: "functions",
//       };
//     }

//     // Inbound
//     if (
//       pathname === "/inbound" ||
//       pathname === "/inbound-calls"
//     ) {
//       return {
//         ...base,
//         title: "Inbound Calls",
//         subtitle:
//           "Manage inbound call routing and dispatch rules",
//         search: false,
//         action: null,
//         kind: "inbound",
//       };
//     }

//     // Outbound / Campaigns
//     if (
//       pathname === "/outbound" ||
//       pathname === "/campaigns"
//     ) {
//       return {
//         ...base,
//         title:
//           pathname === "/outbound" ? "Outbound" : "Campaigns",
//         subtitle: countText(
//           meta.campaigns.total,
//           "total campaign",
//           "total campaigns",
//           "Manage your outbound campaigns"
//         ),
//         search: true,
//         action: "new-campaign",
//         kind: "campaigns",
//       };
//     }

//     if (
//       pathname === "/outbound/new" ||
//       pathname === "/campaigns/new"
//     ) {
//       return {
//         ...base,
//         title: "New Campaign",
//         subtitle: "Create a new outbound campaign",
//         search: false,
//         action: null,
//         kind: "campaign-create",
//       };
//     }

//     if (
//       pathname.startsWith("/outbound/") ||
//       pathname.startsWith("/campaigns/")
//     ) {
//       return {
//         ...base,
//         title: "Campaign Details",
//         subtitle: "View and manage your campaign",
//         search: false,
//         action: null,
//         kind: "campaign-detail",
//       };
//     }

//     // Contacts
//     if (pathname === "/contacts") {
//       return {
//         ...base,
//         title: "Contacts",
//         subtitle:
//           "Manage your global contact list and campaign assignments",
//         search: false,
//         action: null,
//         nudge: true,
//         askDot: true,
//         kind: "contacts",
//       };
//     }

//     // Calls
//     if (
//       pathname === "/calls" ||
//       pathname === "/call-sessions"
//     ) {
//       return {
//         ...base,
//         title: "All Calls History",
//         subtitle: countText(
//           meta.calls.total,
//           "call total",
//           "calls total",
//           "Review call logs and recordings"
//         ),
//         search: true,
//         action: "calls",
//         tour: "Call history",
//         kind: "calls",
//       };
//     }

//     // Integrations
//     if (
//       pathname === "/integrations" ||
//       pathname.startsWith("/integrations/")
//     ) {
//       return {
//         ...base,
//         title: "Integrations",
//         subtitle:
//           "Connect and manage external tools that power your agents",
//         search: false,
//         action: null,
//         tour: "Integrations",
//         askDot: true,
//         kind: "integrations",
//       };
//     }

//     // Phone Numbers
//     if (
//       pathname === "/phone-numbers" ||
//       pathname === "/phone-number"
//     ) {
//       return {
//         ...base,
//         title: "Phone Numbers",
//         subtitle:
//           "Connect a provider, buy numbers, and route calls to AI agents",
//         search: false,
//         action: null,
//         tour: "Phone numbers",
//         askDot: true,
//         kind: "phone-numbers",
//       };
//     }

//     // Analytics
//     if (
//       pathname === "/analytics" ||
//       pathname.startsWith("/analytics/")
//     ) {
//       return {
//         ...base,
//         title: "Analytics",
//         subtitle:
//           "Track calls, performance, usage and agent activity",
//         search: false,
//         action: null,
//         kind: "analytics",
//       };
//     }

//     // Billing
//     if (pathname === "/billing") {
//       return {
//         ...base,
//         title: "Billing & Credits",
//         subtitle:
//           "Manage your organization's credits, plan and usage",
//         search: false,
//         action: null,
//         askDot: true,
//         kind: "billing",
//       };
//     }

//     // Webhooks
//     if (
//       pathname === "/webhooks" ||
//       pathname.startsWith("/webhooks/")
//     ) {
//       return {
//         ...base,
//         title: "Webhooks",
//         subtitle:
//           "Configure and manage webhook integrations",
//         search: true,
//         action: null,
//         kind: "webhooks",
//       };
//     }

//     // API Keys
//     if (
//       pathname === "/api-keys" ||
//       pathname.startsWith("/api-keys/")
//     ) {
//       return {
//         ...base,
//         title: "API Keys",
//         subtitle:
//           "Manage API credentials and access",
//         search: false,
//         action: null,
//         kind: "api-keys",
//       };
//     }

//     // Admin Profile
//     if (pathname === "/profile") {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your personal account information",
//         search: false,
//         action: null,
//         kind: "admin-profile",
//       };
//     }

//     // Admin Settings
//     if (pathname === "/settings") {
//       return {
//         ...base,
//         title: "Settings",
//         subtitle: "Manage your account preferences",
//         search: false,
//         action: null,
//         kind: "settings",
//       };
//     }
//   }

//   // ==========================================================
//   // USER MODULES
//   // ==========================================================

//   if (isUser) {
//     if (pathname === "/profile") {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your personal account information",
//         search: false,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-agents" ||
//       pathname === "/user/agents"
//     ) {
//       return {
//         ...base,
//         title: "My Agents",
//         subtitle: "View your available AI agents",
//         search: true,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-campaigns" ||
//       pathname === "/user/campaigns"
//     ) {
//       return {
//         ...base,
//         title: "My Campaigns",
//         subtitle: "View your campaign activity",
//         search: true,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-calls" ||
//       pathname === "/user/calls"
//     ) {
//       return {
//         ...base,
//         title: "My Calls",
//         subtitle: "Review your call history",
//         search: true,
//         action: null,
//       };
//     }
//   }

//   // ==========================================================
//   // SHARED FALLBACK ROUTES
//   // ==========================================================

//   if (pathname === "/settings") {
//     return {
//       ...base,
//       title: "Settings",
//       subtitle: "Manage your account preferences",
//       search: false,
//       action: null,
//     };
//   }

//   if (
//     pathname === "/self-learning" ||
//     pathname.startsWith("/self-learning/")
//   ) {
//     return {
//       ...base,
//       title: "Self Learning",
//       subtitle: "Review AI learning suggestions from call feedback",
//       search: false,
//       action: null,
//     };
//   }

//   if (pathname === "/profile") {
//     return {
//       ...base,
//       title: "Profile",
//       subtitle: "Manage your profile information",
//       search: false,
//       action: null,
//     };
//   }

//   return base;
// }

// // ============================================================
// // SHARED STYLES
// // ============================================================

// const outlineBtn =
//   "inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-black/10 bg-white px-3 text-[13px] font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/5";

// const primaryBtn =
//   "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-400 px-5 max-sm:px-3 text-[14px] font-semibold text-slate-950 shadow-[0_0_0_1px_rgba(34,211,238,0.25)] transition hover:bg-cyan-300";

// const iconBtn =
//   "relative flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-black/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100";

// const Dot = () => (
//   <span className="absolute right-1 top-1 h-[7px] w-[7px] rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
// );

// // ============================================================
// // TOUR POPOVER
// // ============================================================

// function TourPopover({ name, onLater, onStart }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -6 }}
//       transition={{ duration: 0.18 }}
//       className="absolute right-3 top-[calc(100%+10px)] z-50 w-[320px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-4 shadow-2xl sm:right-6 dark:bg-[#15161A]"
//     >
//       <span className="absolute -top-1.5 right-14 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[150px] dark:bg-[#15161A]" />

//       <button
//         type="button"
//         aria-label="Close"
//         onClick={onLater}
//         className="absolute right-3 top-3 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
//       >
//         <X size={15} />
//       </button>

//       <div className="flex gap-3">
//         <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-500">
//           <Compass size={16} />
//         </div>

//         <div className="min-w-0 pr-4">
//           <p className="text-[14px] font-bold text-zinc-900 dark:text-zinc-50">
//             New to {name}?
//           </p>

//           <p className="mt-1.5 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//             A step-by-step tour shows how this page works, from
//             start to finish. Look for Guide me buttons for the
//             details of each part.
//           </p>
//         </div>
//       </div>

//       <div className="mt-4 flex items-center justify-end gap-2">
//         <button
//           type="button"
//           onClick={onLater}
//           className="rounded-lg px-3 py-1.5 text-[12px] font-medium text-zinc-500 transition hover:text-zinc-800 dark:hover:text-zinc-200"
//         >
//           Later
//         </button>

//         <button
//           type="button"
//           onClick={onStart}
//           className="rounded-lg bg-cyan-400 px-3.5 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
//         >
//           Start the tour
//         </button>
//       </div>
//     </motion.div>
//   );
// }

// // ============================================================
// // NUDGE POPOVER
// // ============================================================

// function NudgePopover({ onClose, onYes }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -6 }}
//       transition={{ duration: 0.18 }}
//       className="absolute right-3 top-[calc(100%+6px)] z-50 w-[250px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-3.5 shadow-2xl sm:right-[250px] dark:bg-[#15161A]"
//     >
//       <span className="absolute -top-1.5 right-8 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[70px] dark:bg-[#15161A]" />

//       <button
//         type="button"
//         aria-label="Close"
//         onClick={onClose}
//         className="absolute right-2.5 top-2.5 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
//       >
//         <X size={14} />
//       </button>

//       <p className="pr-5 text-[13px] font-medium leading-snug text-zinc-800 dark:text-zinc-100">
//         No contacts yet — want help importing a list?
//       </p>

//       <button
//         type="button"
//         onClick={onYes}
//         className="mt-3 rounded-lg bg-cyan-400 px-3 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
//       >
//         Yes, help me
//       </button>
//     </motion.div>
//   );
// }

// // ============================================================
// // HEADER
// // ============================================================

// export default function Header({
//   onThemeToggle,
//   theme,
//   credits = null,
//   workspaceId,
//   onMenuClick,
// }) {
//   // ==========================================================
//   // AUTH
//   // ==========================================================

//   const authContext = useAuthenticatedUser();

//   const user = authContext.user;
//   const role = authContext.role;

//   const currentWorkspaceId =
//     workspaceId || authContext.workspaceId || null;

//   // ==========================================================
//   // META
//   // ==========================================================

//   const meta = {
//     agents: useMeta("agents"),
//     kb: useMeta("kb"),
//     campaigns: useMeta("campaigns"),
//     calls: useMeta("calls"),
//   };

//   const cfg = useRouteConfig(meta, role);

//   const { pathname } = useLocation();
//   const navigate = useNavigate();

//   // ==========================================================
//   // CREDIT BALANCE
//   // ==========================================================

//   const [headerCredits, setHeaderCredits] = useState(
//     Number.isFinite(Number(credits)) ? Number(credits) : null
//   );

//   useEffect(() => {
//     let isMounted = true;

//     const fetchCreditBalance = async () => {
//       // The Admin balance endpoint resolves the logged-in
//       // user's organization automatically.
//       if (role !== "admin") {
//         if (isMounted && Number.isFinite(Number(credits))) {
//           setHeaderCredits(Number(credits));
//         }
//         return;
//       }

//       try {
//         const response = await billingApi.getBalance();

//         const data =
//           response && response.data
//             ? response.data
//             : response;

//         if (
//           isMounted &&
//           data &&
//           data.credit_balance !== undefined &&
//           data.credit_balance !== null
//         ) {
//           setHeaderCredits(Number(data.credit_balance));
//         }
//       } catch (error) {
//         console.error(
//           "Failed to fetch header credit balance:",
//           error
//         );
//       }
//     };

//     fetchCreditBalance();

//     return () => {
//       isMounted = false;
//     };
//   }, [pathname, role, credits]);

//   const [copied, setCopied] = useState(false);

//   // ==========================================================
//   // SEARCH
//   // ==========================================================

//   const [searchOpen, setSearchOpen] = useState(false);
//   const [query, setQuery] = useState("");

//   const searchRef = useRef(null);

//   useEffect(() => {
//     setSearchOpen(false);
//     setQuery("");
//   }, [pathname]);

//   useEffect(() => {
//     if (searchOpen) {
//       searchRef.current?.focus();
//     }
//   }, [searchOpen]);

//   useEffect(() => {
//     const onKey = (event) => {
//       if (
//         (event.metaKey || event.ctrlKey) &&
//         event.key.toLowerCase() === "k" &&
//         cfg.search
//       ) {
//         event.preventDefault();
//         setSearchOpen((previous) => !previous);
//       }
//     };

//     window.addEventListener("keydown", onKey);

//     return () => {
//       window.removeEventListener("keydown", onKey);
//     };
//   }, [cfg.search]);

//   // ==========================================================
//   // TOUR + NUDGE
//   // ==========================================================

//   const [pillDismissed, setPillDismissed] = useState(
//     () => lsGet("Jeeva_tour_pill_dismissed") === "1"
//   );

//   const tourKey = `Jeeva_tour_seen:${pathname}`;
//   const nudgeKey = `Jeeva_nudge_seen:${pathname}`;

//   const [tourOpen, setTourOpen] = useState(false);
//   const [nudgeOpen, setNudgeOpen] = useState(false);

//   useEffect(() => {
//     setTourOpen(
//       !!cfg.tour && lsGet(tourKey) !== "1"
//     );

//     setNudgeOpen(
//       cfg.nudge && lsGet(nudgeKey) !== "1"
//     );
//   }, [
//     pathname,
//     cfg.tour,
//     cfg.nudge,
//     tourKey,
//     nudgeKey,
//   ]);

//   const closeTour = () => {
//     lsSet(tourKey, "1");
//     setTourOpen(false);
//   };

//   const startTour = useCallback(() => {
//     lsSet(tourKey, "1");
//     setTourOpen(false);

//     window.dispatchEvent(
//       new CustomEvent("start-tour", {
//         detail: { path: pathname },
//       })
//     );
//   }, [tourKey, pathname]);

//   const closeNudge = () => {
//     lsSet(nudgeKey, "1");
//     setNudgeOpen(false);
//   };

//   const dismissPill = (event) => {
//     event.stopPropagation();

//     lsSet("Jeeva_tour_pill_dismissed", "1");
//     setPillDismissed(true);
//   };

//   const showTourPill =
//     !pillDismissed && !tourOpen;

//   // ==========================================================
//   // NOTIFICATIONS
//   // ==========================================================

//   // Real notifications will be connected after the backend
//   // notification endpoints are confirmed.
//   const [notifications, setNotifications] = useState([]);

//   const [notificationOpen, setNotificationOpen] =
//     useState(false);

//   const notificationRef = useRef(null);

//   const unreadCount = notifications.filter(
//     (notification) => !notification.read
//   ).length;

//   const markAllRead = () => {
//     setNotifications((previous) =>
//       previous.map((notification) => ({
//         ...notification,
//         read: true,
//       }))
//     );
//   };

//   const clearAllNotifications = () => {
//     setNotifications([]);
//   };

//   const markNotificationRead = (id) => {
//     setNotifications((previous) =>
//       previous.map((notification) =>
//         notification.id === id
//           ? { ...notification, read: true }
//           : notification
//       )
//     );
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         notificationRef.current &&
//         !notificationRef.current.contains(event.target)
//       ) {
//         setNotificationOpen(false);
//       }
//     };

//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         setNotificationOpen(false);
//         setSearchOpen(false);
//       }
//     };

//     document.addEventListener(
//       "mousedown",
//       handleClickOutside
//     );

//     document.addEventListener(
//       "keydown",
//       handleEscape
//     );

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleClickOutside
//       );

//       document.removeEventListener(
//         "keydown",
//         handleEscape
//       );
//     };
//   }, []);

//   // ==========================================================
//   // COPY WORKSPACE ID
//   // ==========================================================

//   const handleCopyWorkspaceId = async () => {
//     if (!currentWorkspaceId) return;

//     try {
//       if (!navigator.clipboard?.writeText) {
//         throw new Error("Clipboard is not available");
//       }

//       await navigator.clipboard.writeText(
//         String(currentWorkspaceId)
//       );

//       setCopied(true);

//       window.setTimeout(() => {
//         setCopied(false);
//       }, 1400);
//     } catch (error) {
//       console.error("Unable to copy workspace ID:", error);
//     }
//   };

//   // ==========================================================
//   // PAGE ACTIONS
//   // ==========================================================

//   const renderAction = (mobileRow = false) => {
//     const labelCls = mobileRow ? "" : "hidden sm:inline";
//     const lgLabelCls = mobileRow ? "" : "hidden lg:inline";
//     const clearCacheHide = mobileRow ? "" : "max-sm:hidden";
//     switch (cfg.action) {
//       case "new-agent":
//         return (
//           <button
//             type="button"
//             onClick={() => navigate("/agents/create")}
//             aria-label="New Agent"
//             className={primaryBtn}
//           >
//             <Plus size={16} strokeWidth={2.4} />
//             <span className={labelCls}>
//               New Agent
//             </span>
//           </button>
//         );

//       case "new-campaign":
//         return (
//           <button
//             type="button"
//             onClick={() => navigate("/outbound/new")}
//             aria-label="New Campaign"
//             className={primaryBtn}
//           >
//             <Plus size={16} strokeWidth={2.4} />
//             <span className={labelCls}>
//               New Campaign
//             </span>
//           </button>
//         );

//       case "kb-create":
//         return (
//           <>
//             <button
//               type="button"
//               aria-label="Guide"
//               onClick={startTour}
//               className={`${iconBtn} !text-cyan-500`}
//             >
//               <Compass size={16} />
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-create")}
//               aria-label="Create Knowledge Base"
//               className={primaryBtn}
//             >
//               <Plus size={16} strokeWidth={2.4} />
//               <span className={labelCls}>
//                 Create Knowledge Base
//               </span>
//             </button>
//           </>
//         );

//       case "kb-detail":
//         return (
//           <div className="flex items-center gap-1.5 sm:gap-2">
//             <button
//               type="button"
//               onClick={emit("kb-refresh")}
//               aria-label="Refresh"
//               className={outlineBtn}
//             >
//               <RefreshCw size={14} />
//               <span className={lgLabelCls}>
//                 Refresh
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-clear-cache")}
//               aria-label="Clear cache"
//               className={`${outlineBtn} ${clearCacheHide}`}
//             >
//               <Zap size={14} />
//               <span className={lgLabelCls}>
//                 Clear cache
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-exclusions")}
//               className={`hidden xl:inline-flex ${outlineBtn}`}
//             >
//               <Filter size={14} />
//               <span>Exclusions</span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-delete")}
//               className={`hidden lg:inline-flex ${outlineBtn} hover:!border-red-200 hover:!bg-red-50 hover:!text-red-500 dark:hover:!border-red-500/30 dark:hover:!bg-red-500/10 dark:hover:!text-red-400`}
//             >
//               <Trash2 size={14} />
//               <span>Delete</span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-add-source")}
//               aria-label="Add Source"
//               className={`${primaryBtn} !h-9 !px-3 sm:!px-4 !text-[13px]`}
//             >
//               <Plus size={15} strokeWidth={2.6} />
//               <span className={labelCls}>Add Source</span>
//             </button>
//           </div>
//         );

//       case "calls":
//         return (
//           <div className="flex items-center gap-1.5 sm:gap-2">
//             <button
//               type="button"
//               onClick={emit("calls-refresh")}
//               aria-label="Refresh"
//               className={outlineBtn}
//             >
//               <RefreshCw size={14} />
//               <span className={lgLabelCls}>
//                 Refresh
//               </span>
//             </button>

//             <button
//               type="button"
//               aria-label="History"
//               onClick={emit("calls-history")}
//               className={`${outlineBtn} !px-2.5`}
//             >
//               <History size={15} />
//             </button>

//             <button
//               type="button"
//               aria-label="Guide"
//               onClick={startTour}
//               className={`${iconBtn} !text-cyan-500`}
//             >
//               <Compass size={16} />
//             </button>

//             {/* <button
//               type="button"
//               onClick={emit("calls-export")}
//               className={outlineBtn}
//             >
//               <Download size={14} />
//               <span className={lgLabelCls}>
//                 Export
//               </span>
//             </button> */}
//           </div>
//         );

//       default:
//         return null;
//     }
//   };

//   // ==========================================================
//   // JSX
//   // ==========================================================

//   return (
//     <>
//     <motion.header
//       initial={{ y: -18, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{
//         duration: 0.45,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className="sticky top-0 z-30 border-b border-black/10 bg-white/95 antialiased backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#080a0d]/95"
//     >
//       <div className="flex min-h-[56px] items-center justify-between gap-2 px-3 sm:min-h-[72px] sm:gap-4 sm:px-6">
//       {/* LEFT: MENU BUTTON (mobile) + TITLE + SUBTITLE */}

//       <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none sm:shrink-0">
//         <button
//           type="button"
//           onClick={onMenuClick}
//           aria-label="Open menu"
//           className={`${iconBtn} shrink-0 lg:hidden`}
//         >
//           <Menu size={20} />
//         </button>

//         <div className="min-w-0 flex-1 sm:flex-none">
//           <motion.h2
//             key={cfg.title}
//             initial={{ opacity: 0, y: 5 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.22 }}
//             className="flex min-w-0 items-center gap-2 text-[16px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
//           >
//             <span
//               className="max-w-full truncate sm:max-w-[280px]"
//               title={cfg.title}
//             >
//               {cfg.title}
//             </span>

//             <Info
//               size={14}
//               strokeWidth={2}
//               className="hidden shrink-0 text-zinc-400 sm:block dark:text-zinc-500"
//             />
//           </motion.h2>

//           <motion.div
//             key={`${cfg.title}-${cfg.subtitle}`}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.08 }}
//             className="mt-1 hidden items-center gap-2 text-[12px] text-zinc-600 sm:flex dark:text-zinc-400"
//           >
//             {cfg.subtitle && (
//               <>
//                 <span className="hidden sm:inline">
//                   {cfg.subtitle}
//                 </span>

//                 {currentWorkspaceId && (
//                   <span className="hidden text-zinc-400 sm:inline">
//                     ·
//                   </span>
//                 )}
//               </>
//             )}

//             <span className="max-w-[110px] truncate font-mono text-[11px] font-medium tracking-tight text-zinc-500 sm:max-w-none">
//               # {currentWorkspaceId || "Workspace ID unavailable"}
//             </span>

//             {currentWorkspaceId && (
//               <button
//                 type="button"
//                 aria-label="Copy workspace ID"
//                 onClick={handleCopyWorkspaceId}
//                 className="shrink-0 rounded p-0.5 text-zinc-400 transition-colors hover:bg-black/5 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-zinc-200"
//               >
//                 {copied ? (
//                   <Check
//                     size={11}
//                     className="text-emerald-500"
//                     strokeWidth={3}
//                   />
//                 ) : (
//                   <Copy size={11} />
//                 )}
//               </button>
//             )}
//           </motion.div>
//         </div>
//       </div>

//       {/* RIGHT */}

//       <div className="flex shrink-0 items-center justify-end gap-1 sm:min-w-0 sm:flex-1 sm:gap-2.5">
//         {/* SEARCH */}

//         {cfg.search && (
//           <AnimatePresence initial={false} mode="wait">
//             {searchOpen ? (
//               <motion.div
//                 key="search-open"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.15 }}
//                 className="fixed inset-x-3 top-3 z-50 flex h-11 items-center gap-2 rounded-lg border border-cyan-500/40 bg-white px-3 shadow-xl ring-2 ring-cyan-500/15 md:static md:inset-auto md:z-auto md:h-9 md:w-60 md:overflow-hidden md:shadow-none dark:bg-[#0D0F12]"
//               >
//                 <Search
//                   size={15}
//                   className="shrink-0 text-zinc-400"
//                 />

//                 <input
//                   ref={searchRef}
//                   value={query}
//                   onChange={(event) =>
//                     setQuery(event.target.value)
//                   }
//                   onKeyDown={(event) => {
//                     if (event.key === "Enter") {
//                       window.dispatchEvent(
//                         new CustomEvent("global-search", {
//                           detail: { query },
//                         })
//                       );
//                     }
//                   }}
//                   placeholder="Search..."
//                   aria-label="Search"
//                   className="min-w-0 flex-1 bg-transparent text-base font-medium text-zinc-800 outline-none placeholder:text-zinc-400 md:text-[13px] dark:text-zinc-100"
//                 />

//                 <kbd className="hidden rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-500 md:inline dark:border-white/10 dark:bg-white/5">
//                   Esc
//                 </kbd>

//                 <button
//                   type="button"
//                   aria-label="Close search"
//                   onClick={() => setSearchOpen(false)}
//                   className="shrink-0 text-zinc-400 md:hidden"
//                 >
//                   <X size={16} />
//                 </button>
//               </motion.div>
//             ) : (
//               <motion.button
//                 key="search-closed"
//                 type="button"
//                 aria-label="Search"
//                 onClick={() => setSearchOpen(true)}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 className={iconBtn}
//               >
//                 <Search size={17} />
//               </motion.button>
//             )}
//           </AnimatePresence>
//         )}

//         {/* CREDITS */}

//         {Number.isFinite(headerCredits) && (
//           <button
//             type="button"
//             onClick={() => navigate("/billing")}
//             title="View billing and credits"
//             className={`hidden sm:inline-flex ${outlineBtn}`}
//           >
//             <Coins size={14} className="text-cyan-500" />

//             <span>
//               {headerCredits.toLocaleString("en-IN", {
//                 maximumFractionDigits: 3,
//               })}{" "}
//               credits
//             </span>
//           </button>
//         )}

//         {/* THEME */}

//         <button
//           type="button"
//           onClick={onThemeToggle}
//           aria-label="Toggle Theme"
//           className="hidden h-9 w-9 items-center justify-center rounded-lg border border-black/10 bg-white text-zinc-500 transition hover:bg-zinc-50 hover:text-zinc-800 sm:flex dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100"
//         >
//           {theme === "dark" ? (
//             <Moon size={16} />
//           ) : (
//             <Sun size={16} />
//           )}
//         </button>

//         {/* ASK Jeeva */}

//         <button
//           type="button"
//           onClick={emit("ask-Jeeva-open")}
//           className="relative hidden h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 sm:inline-flex dark:text-cyan-400"
//         >
//           <Sparkles size={14} />
//           <span>Ask Jeeva</span>

//           {cfg.askDot && (
//             <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
//           )}
//         </button>

//         {/* TAKE THE TOUR */}

//         {showTourPill && (
//           <button
//             type="button"
//             onClick={startTour}
//             className="hidden h-9 items-center gap-2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-cyan-400/10 pl-3 pr-2 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 xl:inline-flex dark:text-cyan-400"
//           >
//             <Compass size={14} />

//             <span>Take the tour</span>

//             <span
//               role="button"
//               aria-label="Dismiss tour"
//               onClick={dismissPill}
//               className="ml-0.5 rounded-full p-0.5 text-cyan-500/70 transition hover:bg-cyan-400/20 hover:text-cyan-500"
//             >
//               <X size={12} />
//             </span>
//           </button>
//         )}

//         {/* HELP */}

//         <button
//           type="button"
//           aria-label="Help"
//           onClick={emit("open-help")}
//           className={`${iconBtn} max-sm:hidden`}
//         >
//           <HelpCircle size={17} />
//           <Dot />
//         </button>

//         {/* NOTIFICATIONS */}

//         <div className="sm:relative" ref={notificationRef}>
//           <button
//             type="button"
//             aria-label="Notifications"
//             aria-expanded={notificationOpen}
//             onClick={() =>
//               setNotificationOpen((previous) => !previous)
//             }
//             className={iconBtn}
//           >
//             <Bell size={17} />

//             {unreadCount > 0 && (
//               <span className="absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-bold text-slate-950 ring-2 ring-white dark:ring-[#080a0d]">
//                 {unreadCount > 9 ? "9+" : unreadCount}
//               </span>
//             )}
//           </button>

//           {notificationOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -8, scale: 0.97 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               transition={{ duration: 0.18 }}
//               className="absolute inset-x-3 top-[calc(100%+8px)] z-[100] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[340px] dark:border-white/10 dark:bg-[#141519]"
//             >
//               <div className="flex items-center justify-between border-b border-black/5 px-4 py-3 dark:border-white/[0.06]">
//                 <div className="flex items-center gap-2">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10">
//                     <Bell
//                       size={15}
//                       className="text-cyan-500"
//                     />
//                   </div>

//                   <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
//                     Notifications
//                   </span>

//                   {unreadCount > 0 && (
//                     <span className="flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-cyan-500 px-1 text-[10px] font-bold text-white">
//                       {unreadCount}
//                     </span>
//                   )}
//                 </div>
//               </div>

//               <div className="flex items-center gap-2 px-4 py-2.5">
//                 <button
//                   type="button"
//                   onClick={markAllRead}
//                   disabled={unreadCount === 0}
//                   className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
//                 >
//                   <Check size={12} />
//                   Mark all read
//                 </button>

//                 <button
//                   type="button"
//                   onClick={clearAllNotifications}
//                   disabled={notifications.length === 0}
//                   className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
//                 >
//                   <Trash2 size={12} />
//                   Clear all
//                 </button>
//               </div>

//               <div className="max-h-[320px] overflow-y-auto">
//                 {notifications.length === 0 ? (
//                   <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
//                     <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-white/5">
//                       <Bell
//                         size={20}
//                         className="text-zinc-400"
//                       />
//                     </div>

//                     <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
//                       All caught up!
//                     </p>

//                     <p className="mt-1 text-xs text-zinc-500">
//                       You have no notifications right now.
//                     </p>
//                   </div>
//                 ) : (
//                   notifications.map((notification) => (
//                     <button
//                       key={notification.id}
//                       type="button"
//                       onClick={() =>
//                         markNotificationRead(notification.id)
//                       }
//                       className={`relative flex w-full gap-3 border-b border-black/[0.04] px-4 py-3 text-left transition hover:bg-zinc-50 dark:border-white/[0.04] dark:hover:bg-white/[0.03] ${
//                         !notification.read
//                           ? "bg-zinc-50 dark:bg-white/[0.025]"
//                           : "bg-white dark:bg-[#141519]"
//                       }`}
//                     >
//                       <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
//                         <AlertTriangle
//                           size={16}
//                           className="text-amber-500"
//                         />
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center justify-between gap-2">
//                           <p className="truncate text-[12px] font-bold text-zinc-800 dark:text-zinc-100">
//                             {notification.title}
//                           </p>

//                           {!notification.read && (
//                             <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
//                           )}
//                         </div>

//                         <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//                           {notification.message}
//                         </p>

//                         <p className="mt-1.5 text-[10px] text-zinc-400 dark:text-zinc-500">
//                           {notification.time}
//                         </p>
//                       </div>
//                     </button>
//                   ))
//                 )}
//               </div>

//               <div className="border-t border-black/[0.06] px-4 py-3 text-center dark:border-white/[0.06]">
//                 <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
//                   {notifications.length === 0
//                     ? "No notifications"
//                     : `All ${notifications.length} notification${
//                         notifications.length !== 1 ? "s" : ""
//                       } shown`}
//                 </p>
//               </div>
//             </motion.div>
//           )}
//         </div>

//         {/* PAGE-SPECIFIC ACTIONS */}

//         <div className="hidden items-center gap-2 sm:flex">{renderAction()}</div>
//       </div>

//       </div>

//       {/* POPOVERS */}

//       <AnimatePresence>
//         {tourOpen && cfg.tour && (
//           <TourPopover
//             name={cfg.tour}
//             onLater={closeTour}
//             onStart={startTour}
//           />
//         )}

//         {nudgeOpen && (
//           <NudgePopover
//             onClose={closeNudge}
//             onYes={() => {
//               closeNudge();

//               window.dispatchEvent(
//                 new CustomEvent("ask-Jeeva-open", {
//                   detail: {
//                     prompt: "Help me import a contact list",
//                   },
//                 })
//               );
//             }}
//           />
//         )}
//       </AnimatePresence>
//     </motion.header>

//     {/* MOBILE ACTION ROW (scrolls away with the page) */}
//     {(cfg.action || Number.isFinite(headerCredits)) && (
//       <div className="flex items-center gap-2 overflow-x-auto border-b border-black/5 bg-white/60 px-3 py-2 sm:hidden dark:border-white/5 dark:bg-[#080a0d]/60 [&>*]:shrink-0">
//         {Number.isFinite(headerCredits) && (
//           <button
//             type="button"
//             onClick={() => navigate("/billing")}
//             className={outlineBtn}
//           >
//             <Coins size={14} className="text-cyan-500" />
//             <span>
//               {headerCredits.toLocaleString("en-IN", {
//                 maximumFractionDigits: 3,
//               })}
//             </span>
//           </button>
//         )}

//         <button
//           type="button"
//           onClick={emit("ask-Jeeva-open")}
//           className={`${outlineBtn} !border-cyan-400/30 !bg-cyan-400/10 !text-cyan-600 dark:!text-cyan-400`}
//         >
//           <Sparkles size={14} />
//           <span>Ask Jeeva</span>
//         </button>

//         {renderAction(true)}
//       </div>
//     )}
//     </>
//   );
// }



// import React, {
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";

// import {
//   Bell,
//   Plus,
//   Search,
//   Copy,
//   Check,
//   Info,
//   HelpCircle,
//   RefreshCw,
//   Trash2,
//   Filter,
//   Zap,
//   Sun,
//   Moon,
//   AlertTriangle,
//   Sparkles,
//   Compass,
//   X,
//   Coins,
//   History,
//   Download,
//   Menu,
// } from "lucide-react";

// import { useLocation, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import billingApi from "../pages/admin/billing/billingApi";
// import { normalizeRole } from "../utils/permissionModules";

// // ============================================================
// // SMALL HELPERS
// // ============================================================

// const emit = (name, detail) => () =>
//   window.dispatchEvent(new CustomEvent(name, { detail }));

// const lsGet = (key) => {
//   try {
//     return localStorage.getItem(key);
//   } catch {
//     return null;
//   }
// };

// const lsSet = (key, value) => {
//   try {
//     localStorage.setItem(key, value);
//   } catch {
//     // Ignore storage errors
//   }
// };

// const readStoredObject = (key) => {
//   try {
//     const value = localStorage.getItem(key);
//     return value ? JSON.parse(value) : null;
//   } catch {
//     return null;
//   }
// };

// // ============================================================
// // AUTHENTICATED USER
// // ============================================================

// function getAuthContext() {
//   const auth = readStoredObject("JeevaAI_auth") || {};
//   const authUser = auth.user || {};

//   const savedUser = readStoredObject("JeevaAI_user") || {};
//   const legacyUser = readStoredObject("user") || {};

//   const user = {
//     ...legacyUser,
//     ...savedUser,
//     ...authUser,
//   };

//   const role = normalizeRole(
//     auth.role || user.role || user.user_role
//   );

//   const fullName =
//     user.full_name ||
//     user.name ||
//     [user.first_name, user.last_name]
//       .filter(Boolean)
//       .join(" ") ||
//     user.email ||
//     "Guest User";

//   const organization =
//     user.organization_name ||
//     user.organization ||
//     user.organizationName ||
//     auth.organization ||
//     user.company ||
//     user.companyName ||
//     "JeevaAI";

//   // Do not assume client_id is a workspace ID.
//   // Use only an explicitly supplied workspace_id.
//   const workspaceId =
//     user.workspace_id ||
//     auth.workspace_id ||
//     null;

//   return {
//     user: {
//       ...user,
//       name: fullName,
//       role,
//       organization,
//     },
//     role,
//     organization,
//     workspaceId,
//   };
// }

// function useAuthenticatedUser() {
//   const [authContext, setAuthContext] = useState(() =>
//     getAuthContext()
//   );

//   useEffect(() => {
//     const updateAuth = () => {
//       setAuthContext(getAuthContext());
//     };

//     window.addEventListener("storage", updateAuth);
//     window.addEventListener("auth-updated", updateAuth);
//     window.addEventListener("JeevaAI-auth-changed", updateAuth);

//     return () => {
//       window.removeEventListener("storage", updateAuth);
//       window.removeEventListener("auth-updated", updateAuth);
//       window.removeEventListener(
//         "JeevaAI-auth-changed",
//         updateAuth
//       );
//     };
//   }, []);

//   return authContext;
// }

// // ============================================================
// // META COUNTS
// // ============================================================

// /*
// Pages can publish counts like:

// window.__agentsMeta = { total: 1 };

// window.dispatchEvent(
//   new CustomEvent("agents-meta", {
//     detail: { total: 1 }
//   })
// );
// */

// function useMeta(key) {
//   const globalKey = `__${key}Meta`;

//   const [meta, setMeta] = useState(
//     () =>
//       (typeof window !== "undefined" && window[globalKey]) || {}
//   );

//   useEffect(() => {
//     const onMeta = (event) => {
//       setMeta({
//         ...(event.detail || window[globalKey] || {}),
//       });
//     };

//     window.addEventListener(`${key}-meta`, onMeta);

//     return () => {
//       window.removeEventListener(`${key}-meta`, onMeta);
//     };
//   }, [key, globalKey]);

//   return meta;
// }

// const countText = (total, singular, plural, fallback) => {
//   if (typeof total !== "number") return fallback;

//   return `${total} ${total === 1 ? singular : plural}`;
// };

// // ============================================================
// // ROUTE CONFIG
// // ============================================================

// function useRouteConfig(meta, role) {
//   const { pathname: raw } = useLocation();

//   const pathname =
//     raw.length > 1 ? raw.replace(/\/+$/, "") : raw;

//   const isSuperadmin = role === "superadmin";
//   const isAdmin = role === "admin";
//   const isUser = role === "user";

//   const isDashboard =
//     pathname === "/dashboard" ||
//     pathname === "/superadmin/dashboard" ||
//     pathname === "/admin/dashboard" ||
//     pathname === "/user/dashboard";

//   const dashboardTitles = {
//     superadmin: "Superadmin Dashboard",
//     admin: "Admin Dashboard",
//     user: "Dashboard",
//   };

//   const base = {
//     title: "Dashboard",
//     subtitle: "Overview of your voice AI platform",
//     search: true,
//     action: null,
//     tour: null,
//     nudge: false,
//     askDot: false,
//     kind: "default",
//   };

//   // ==========================================================
//   // DASHBOARDS
//   // ==========================================================

//   if (isDashboard) {
//     return {
//       ...base,
//       title: dashboardTitles[role] || "Dashboard",
//       subtitle:
//         isSuperadmin
//           ? "Monitor and manage the entire Ravan AI platform"
//           : isAdmin
//           ? "Manage your organization and voice AI operations"
//           : "Your voice AI workspace overview",
//       action: isAdmin ? "new-agent" : null,
//     };
//   }

//   // ==========================================================
//   // SUPERADMIN MODULES
//   // ==========================================================

//   if (isSuperadmin) {
//     // Organizations
//     if (
//       pathname === "/superadmin/organizations" ||
//       pathname.startsWith("/superadmin/organizations/")
//     ) {
//       const isDetail =
//         pathname !== "/superadmin/organizations";

//       return {
//         ...base,
//         title: isDetail
//           ? "Organization Details"
//           : "Organizations",
//         subtitle: isDetail
//           ? "View organization information and account activity"
//           : "Manage all organizations registered on the platform",
//         search: true,
//         action: null,
//         kind: isDetail ? "organization-detail" : "organizations",
//       };
//     }

//     // Platform Users
//     if (
//       pathname === "/superadmin/users" ||
//       pathname.startsWith("/superadmin/users/")
//     ) {
//       const isDetail = pathname !== "/superadmin/users";

//       return {
//         ...base,
//         title: isDetail ? "User Details" : "Platform Users",
//         subtitle: isDetail
//           ? "Review platform user information and permissions"
//           : "Manage users and their platform access",
//         search: true,
//         action: null,
//         kind: isDetail ? "user-detail" : "platform-users",
//       };
//     }

//     // Credits
//     if (pathname === "/superadmin/credits") {
//       return {
//         ...base,
//         title: "Credits",
//         subtitle:
//           "Manage organization credits, balances and usage",
//         search: false,
//         action: null,
//         kind: "platform-credits",
//       };
//     }

//     // Transactions
//     if (pathname === "/superadmin/transactions") {
//       return {
//         ...base,
//         title: "Transactions",
//         subtitle:
//           "Monitor credit transactions across organizations",
//         search: false,
//         action: null,
//         kind: "platform-transactions",
//       };
//     }

//     // Platform Analytics
//     if (
//       pathname === "/superadmin/analytics" ||
//       pathname.startsWith("/superadmin/analytics/")
//     ) {
//       return {
//         ...base,
//         title: "Platform Analytics",
//         subtitle:
//           "Analyze platform performance and organization activity",
//         search: false,
//         action: null,
//         kind: "platform-analytics",
//       };
//     }

//     // Audit Logs
//     if (pathname === "/superadmin/audit-logs") {
//       return {
//         ...base,
//         title: "Audit Logs",
//         subtitle:
//           "Monitor administrative actions and platform activity",
//         search: false,
//         action: null,
//         kind: "audit-logs",
//       };
//     }

//     // Superadmin Profile
//     if (
//       pathname === "/superadmin/profile" ||
//       pathname === "/profile"
//     ) {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your Superadmin account information",
//         search: false,
//         action: null,
//         kind: "superadmin-profile",
//       };
//     }

//     // Superadmin Settings
//     if (pathname === "/superadmin/settings") {
//       return {
//         ...base,
//         title: "Platform Settings",
//         subtitle: "Manage platform-level settings",
//         search: false,
//         action: null,
//         kind: "platform-settings",
//       };
//     }
//   }

//   // ==========================================================
//   // ADMIN MODULES
//   // ==========================================================

//   if (isAdmin) {
//     // Organization
//     if (
//       pathname === "/organization" ||
//       pathname === "/admin/organization" ||
//       pathname === "/admin/organizations"
//     ) {
//       return {
//         ...base,
//         title: "Organization",
//         subtitle:
//           "Manage your organization profile and configuration",
//         search: false,
//         action: null,
//         kind: "organization",
//       };
//     }

//     // Users
//     if (
//       pathname === "/users" ||
//       pathname === "/admin/users"
//     ) {
//       return {
//         ...base,
//         title: "Users",
//         subtitle:
//           "Manage organization users and their access permissions",
//         search: true,
//         action: null,
//         kind: "users",
//       };
//     }

//     // Agents
//     if (pathname === "/agents") {
//       return {
//         ...base,
//         title: "Agents",
//         subtitle: countText(
//           meta.agents.total,
//           "total agent",
//           "total agents",
//           "Manage your voice AI agents"
//         ),
//         search: true,
//         action: "new-agent",
//         kind: "agents",
//       };
//     }

//     if (
//       pathname === "/agents/create" ||
//       pathname === "/agents/new"
//     ) {
//       return {
//         ...base,
//         title: "Create Agent",
//         subtitle: "Build a new AI assistant",
//         search: false,
//         action: null,
//         kind: "agent-create",
//       };
//     }

//     if (pathname.startsWith("/agents/")) {
//       return {
//         ...base,
//         title: "Agent Details",
//         subtitle: "View and manage your AI agent",
//         search: false,
//         action: null,
//         kind: "agent-detail",
//       };
//     }

//     // Knowledge Base
//     if (pathname === "/knowledge-base") {
//       return {
//         ...base,
//         title: "Knowledge Base",
//         subtitle: countText(
//           meta.kb.total,
//           "knowledge base",
//           "knowledge bases",
//           "Manage your knowledge bases and sources"
//         ),
//         search: true,
//         action: "kb-create",
//         kind: "kb-list",
//       };
//     }

//     if (pathname.startsWith("/knowledge-base/")) {
//       return {
//         ...base,
//         title:
//           meta.kb.name ||
//           pathname.split("/").filter(Boolean)[1] ||
//           "Knowledge Base",
//         subtitle: "Manage knowledge base sources and settings",
//         search: false,
//         action: "kb-detail",
//         kind: "kb-detail",
//       };
//     }

//     // Functions
//     if (
//       pathname === "/functions" ||
//       pathname.startsWith("/functions/")
//     ) {
//       return {
//         ...base,
//         title: "Functions",
//         subtitle:
//           "Manage custom functions and agent capabilities",
//         search: true,
//         action: null,
//         kind: "functions",
//       };
//     }

//     // Inbound
//     if (
//       pathname === "/inbound" ||
//       pathname === "/inbound-calls"
//     ) {
//       return {
//         ...base,
//         title: "Inbound Calls",
//         subtitle:
//           "Manage inbound call routing and dispatch rules",
//         search: false,
//         action: null,
//         kind: "inbound",
//       };
//     }

//     // Outbound / Campaigns
//     if (
//       pathname === "/outbound" ||
//       pathname === "/campaigns"
//     ) {
//       return {
//         ...base,
//         title:
//           pathname === "/outbound" ? "Outbound" : "Campaigns",
//         subtitle: countText(
//           meta.campaigns.total,
//           "total campaign",
//           "total campaigns",
//           "Manage your outbound campaigns"
//         ),
//         search: true,
//         action: "new-campaign",
//         kind: "campaigns",
//       };
//     }

//     if (
//       pathname === "/outbound/new" ||
//       pathname === "/campaigns/new"
//     ) {
//       return {
//         ...base,
//         title: "New Campaign",
//         subtitle: "Create a new outbound campaign",
//         search: false,
//         action: null,
//         kind: "campaign-create",
//       };
//     }

//     if (
//       pathname.startsWith("/outbound/") ||
//       pathname.startsWith("/campaigns/")
//     ) {
//       return {
//         ...base,
//         title: "Campaign Details",
//         subtitle: "View and manage your campaign",
//         search: false,
//         action: null,
//         kind: "campaign-detail",
//       };
//     }

//     // Contacts
//     if (pathname === "/contacts") {
//       return {
//         ...base,
//         title: "Contacts",
//         subtitle:
//           "Manage your global contact list and campaign assignments",
//         search: false,
//         action: null,
//         nudge: true,
//         askDot: true,
//         kind: "contacts",
//       };
//     }

//     // Calls
//     if (
//       pathname === "/calls" ||
//       pathname === "/call-sessions"
//     ) {
//       return {
//         ...base,
//         title: "All Calls History",
//         subtitle: countText(
//           meta.calls.total,
//           "call total",
//           "calls total",
//           "Review call logs and recordings"
//         ),
//         search: true,
//         action: "calls",
//         tour: "Call history",
//         kind: "calls",
//       };
//     }

//     // Integrations
//     if (
//       pathname === "/integrations" ||
//       pathname.startsWith("/integrations/")
//     ) {
//       return {
//         ...base,
//         title: "Integrations",
//         subtitle:
//           "Connect and manage external tools that power your agents",
//         search: false,
//         action: null,
//         tour: "Integrations",
//         askDot: true,
//         kind: "integrations",
//       };
//     }

//     // Phone Numbers
//     if (
//       pathname === "/phone-numbers" ||
//       pathname === "/phone-number"
//     ) {
//       return {
//         ...base,
//         title: "Phone Numbers",
//         subtitle:
//           "Connect a provider, buy numbers, and route calls to AI agents",
//         search: false,
//         action: null,
//         tour: "Phone numbers",
//         askDot: true,
//         kind: "phone-numbers",
//       };
//     }

//     // Analytics
//     if (
//       pathname === "/analytics" ||
//       pathname.startsWith("/analytics/")
//     ) {
//       return {
//         ...base,
//         title: "Analytics",
//         subtitle:
//           "Track calls, performance, usage and agent activity",
//         search: false,
//         action: null,
//         kind: "analytics",
//       };
//     }

//     // Billing
//     if (pathname === "/billing") {
//       return {
//         ...base,
//         title: "Billing & Credits",
//         subtitle:
//           "Manage your organization's credits, plan and usage",
//         search: false,
//         action: null,
//         askDot: true,
//         kind: "billing",
//       };
//     }

//     // Webhooks
//     if (
//       pathname === "/webhooks" ||
//       pathname.startsWith("/webhooks/")
//     ) {
//       return {
//         ...base,
//         title: "Webhooks",
//         subtitle:
//           "Configure and manage webhook integrations",
//         search: true,
//         action: null,
//         kind: "webhooks",
//       };
//     }

//     // API Keys
//     if (
//       pathname === "/api-keys" ||
//       pathname.startsWith("/api-keys/")
//     ) {
//       return {
//         ...base,
//         title: "API Keys",
//         subtitle:
//           "Manage API credentials and access",
//         search: false,
//         action: null,
//         kind: "api-keys",
//       };
//     }

//     // Admin Profile
//     if (pathname === "/profile") {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your personal account information",
//         search: false,
//         action: null,
//         kind: "admin-profile",
//       };
//     }

//     // Admin Settings
//     if (pathname === "/settings") {
//       return {
//         ...base,
//         title: "Settings",
//         subtitle: "Manage your account preferences",
//         search: false,
//         action: null,
//         kind: "settings",
//       };
//     }
//   }

//   // ==========================================================
//   // USER MODULES
//   // ==========================================================

//   if (isUser) {
//     if (pathname === "/profile") {
//       return {
//         ...base,
//         title: "Profile",
//         subtitle: "Manage your personal account information",
//         search: false,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-agents" ||
//       pathname === "/user/agents"
//     ) {
//       return {
//         ...base,
//         title: "My Agents",
//         subtitle: "View your available AI agents",
//         search: true,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-campaigns" ||
//       pathname === "/user/campaigns"
//     ) {
//       return {
//         ...base,
//         title: "My Campaigns",
//         subtitle: "View your campaign activity",
//         search: true,
//         action: null,
//       };
//     }

//     if (
//       pathname === "/my-calls" ||
//       pathname === "/user/calls"
//     ) {
//       return {
//         ...base,
//         title: "My Calls",
//         subtitle: "Review your call history",
//         search: true,
//         action: null,
//       };
//     }
//   }

//   // ==========================================================
//   // SHARED FALLBACK ROUTES
//   // ==========================================================

//   if (pathname === "/settings") {
//     return {
//       ...base,
//       title: "Settings",
//       subtitle: "Manage your account preferences",
//       search: false,
//       action: null,
//     };
//   }

//   if (
//     pathname === "/self-learning" ||
//     pathname.startsWith("/self-learning/")
//   ) {
//     return {
//       ...base,
//       title: "Self Learning",
//       subtitle: "Review AI learning suggestions from call feedback",
//       search: false,
//       action: null,
//     };
//   }

//   if (pathname === "/profile") {
//     return {
//       ...base,
//       title: "Profile",
//       subtitle: "Manage your profile information",
//       search: false,
//       action: null,
//     };
//   }

//   return base;
// }

// // ============================================================
// // SHARED STYLES
// // ============================================================

// const outlineBtn =
//   "inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-black/10 bg-white px-3 text-[13px] font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/5";

// const primaryBtn =
//   "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-400 px-5 max-sm:px-3 text-[14px] font-semibold text-slate-950 shadow-[0_0_0_1px_rgba(34,211,238,0.25)] transition hover:bg-cyan-300";

// const iconBtn =
//   "relative flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-black/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100";

// const Dot = () => (
//   <span className="absolute right-1 top-1 h-[7px] w-[7px] rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
// );

// // ============================================================
// // TOUR POPOVER
// // ============================================================

// function TourPopover({ name, onLater, onStart }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -6 }}
//       transition={{ duration: 0.18 }}
//       className="absolute right-3 top-[calc(100%+10px)] z-50 w-[320px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-4 shadow-2xl sm:right-6 dark:bg-[#15161A]"
//     >
//       <span className="absolute -top-1.5 right-14 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[150px] dark:bg-[#15161A]" />

//       <button
//         type="button"
//         aria-label="Close"
//         onClick={onLater}
//         className="absolute right-3 top-3 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
//       >
//         <X size={15} />
//       </button>

//       <div className="flex gap-3">
//         <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-500">
//           <Compass size={16} />
//         </div>

//         <div className="min-w-0 pr-4">
//           <p className="text-[14px] font-bold text-zinc-900 dark:text-zinc-50">
//             New to {name}?
//           </p>

//           <p className="mt-1.5 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//             A step-by-step tour shows how this page works, from
//             start to finish. Look for Guide me buttons for the
//             details of each part.
//           </p>
//         </div>
//       </div>

//       <div className="mt-4 flex items-center justify-end gap-2">
//         <button
//           type="button"
//           onClick={onLater}
//           className="rounded-lg px-3 py-1.5 text-[12px] font-medium text-zinc-500 transition hover:text-zinc-800 dark:hover:text-zinc-200"
//         >
//           Later
//         </button>

//         <button
//           type="button"
//           onClick={onStart}
//           className="rounded-lg bg-cyan-400 px-3.5 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
//         >
//           Start the tour
//         </button>
//       </div>
//     </motion.div>
//   );
// }

// // ============================================================
// // NUDGE POPOVER
// // ============================================================

// function NudgePopover({ onClose, onYes }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -6 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -6 }}
//       transition={{ duration: 0.18 }}
//       className="absolute right-3 top-[calc(100%+6px)] z-50 w-[250px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-3.5 shadow-2xl sm:right-[250px] dark:bg-[#15161A]"
//     >
//       <span className="absolute -top-1.5 right-8 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[70px] dark:bg-[#15161A]" />

//       <button
//         type="button"
//         aria-label="Close"
//         onClick={onClose}
//         className="absolute right-2.5 top-2.5 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
//       >
//         <X size={14} />
//       </button>

//       <p className="pr-5 text-[13px] font-medium leading-snug text-zinc-800 dark:text-zinc-100">
//         No contacts yet — want help importing a list?
//       </p>

//       <button
//         type="button"
//         onClick={onYes}
//         className="mt-3 rounded-lg bg-cyan-400 px-3 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
//       >
//         Yes, help me
//       </button>
//     </motion.div>
//   );
// }

// // ============================================================
// // HEADER
// // ============================================================

// export default function Header({
//   onThemeToggle,
//   theme,
//   credits = null,
//   workspaceId,
//   onMenuClick,
// }) {
//   // ==========================================================
//   // AUTH
//   // ==========================================================

//   const authContext = useAuthenticatedUser();

//   const user = authContext.user;
//   const role = authContext.role;

//   const currentWorkspaceId =
//     workspaceId || authContext.workspaceId || null;

//   // ==========================================================
//   // META
//   // ==========================================================

//   const meta = {
//     agents: useMeta("agents"),
//     kb: useMeta("kb"),
//     campaigns: useMeta("campaigns"),
//     calls: useMeta("calls"),
//   };

//   const cfg = useRouteConfig(meta, role);

//   const { pathname } = useLocation();
//   const navigate = useNavigate();

//   // Knowledge Base pages get their own header layout
//   const isKb =
//     cfg.action === "kb-create" || cfg.action === "kb-detail";
//   const isKbDetail = cfg.action === "kb-detail";

//   // ==========================================================
//   // CREDIT BALANCE
//   // ==========================================================

//   const [headerCredits, setHeaderCredits] = useState(
//     Number.isFinite(Number(credits)) ? Number(credits) : null
//   );

//   useEffect(() => {
//     let isMounted = true;

//     const fetchCreditBalance = async () => {
//       // The Admin balance endpoint resolves the logged-in
//       // user's organization automatically.
//       if (role !== "admin") {
//         if (isMounted && Number.isFinite(Number(credits))) {
//           setHeaderCredits(Number(credits));
//         }
//         return;
//       }

//       try {
//         const response = await billingApi.getBalance();

//         const data =
//           response && response.data
//             ? response.data
//             : response;

//         if (
//           isMounted &&
//           data &&
//           data.credit_balance !== undefined &&
//           data.credit_balance !== null
//         ) {
//           setHeaderCredits(Number(data.credit_balance));
//         }
//       } catch (error) {
//         console.error(
//           "Failed to fetch header credit balance:",
//           error
//         );
//       }
//     };

//     fetchCreditBalance();

//     return () => {
//       isMounted = false;
//     };
//   }, [pathname, role, credits]);

//   const [copied, setCopied] = useState(false);

//   // ==========================================================
//   // SEARCH
//   // ==========================================================

//   const [searchOpen, setSearchOpen] = useState(false);
//   const [query, setQuery] = useState("");

//   const searchRef = useRef(null);

//   useEffect(() => {
//     setSearchOpen(false);
//     setQuery("");
//   }, [pathname]);

//   useEffect(() => {
//     if (searchOpen) {
//       searchRef.current?.focus();
//     }
//   }, [searchOpen]);

//   useEffect(() => {
//     const onKey = (event) => {
//       if (
//         (event.metaKey || event.ctrlKey) &&
//         event.key.toLowerCase() === "k" &&
//         cfg.search
//       ) {
//         event.preventDefault();
//         setSearchOpen((previous) => !previous);
//       }
//     };

//     window.addEventListener("keydown", onKey);

//     return () => {
//       window.removeEventListener("keydown", onKey);
//     };
//   }, [cfg.search]);

//   // ==========================================================
//   // TOUR + NUDGE
//   // ==========================================================

//   const [pillDismissed, setPillDismissed] = useState(
//     () => lsGet("Jeeva_tour_pill_dismissed") === "1"
//   );

//   const tourKey = `Jeeva_tour_seen:${pathname}`;
//   const nudgeKey = `Jeeva_nudge_seen:${pathname}`;

//   const [tourOpen, setTourOpen] = useState(false);
//   const [nudgeOpen, setNudgeOpen] = useState(false);

//   useEffect(() => {
//     setTourOpen(
//       !!cfg.tour && lsGet(tourKey) !== "1"
//     );

//     setNudgeOpen(
//       cfg.nudge && lsGet(nudgeKey) !== "1"
//     );
//   }, [
//     pathname,
//     cfg.tour,
//     cfg.nudge,
//     tourKey,
//     nudgeKey,
//   ]);

//   const closeTour = () => {
//     lsSet(tourKey, "1");
//     setTourOpen(false);
//   };

//   const startTour = useCallback(() => {
//     lsSet(tourKey, "1");
//     setTourOpen(false);

//     window.dispatchEvent(
//       new CustomEvent("start-tour", {
//         detail: { path: pathname },
//       })
//     );
//   }, [tourKey, pathname]);

//   const closeNudge = () => {
//     lsSet(nudgeKey, "1");
//     setNudgeOpen(false);
//   };

//   const dismissPill = (event) => {
//     event.stopPropagation();

//     lsSet("Jeeva_tour_pill_dismissed", "1");
//     setPillDismissed(true);
//   };

//   const showTourPill =
//     !pillDismissed && !tourOpen;

//   // ==========================================================
//   // NOTIFICATIONS
//   // ==========================================================

//   // Real notifications will be connected after the backend
//   // notification endpoints are confirmed.
//   const [notifications, setNotifications] = useState([]);

//   const [notificationOpen, setNotificationOpen] =
//     useState(false);

//   const notificationRef = useRef(null);

//   const unreadCount = notifications.filter(
//     (notification) => !notification.read
//   ).length;

//   const markAllRead = () => {
//     setNotifications((previous) =>
//       previous.map((notification) => ({
//         ...notification,
//         read: true,
//       }))
//     );
//   };

//   const clearAllNotifications = () => {
//     setNotifications([]);
//   };

//   const markNotificationRead = (id) => {
//     setNotifications((previous) =>
//       previous.map((notification) =>
//         notification.id === id
//           ? { ...notification, read: true }
//           : notification
//       )
//     );
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         notificationRef.current &&
//         !notificationRef.current.contains(event.target)
//       ) {
//         setNotificationOpen(false);
//       }
//     };

//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         setNotificationOpen(false);
//         setSearchOpen(false);
//       }
//     };

//     document.addEventListener(
//       "mousedown",
//       handleClickOutside
//     );

//     document.addEventListener(
//       "keydown",
//       handleEscape
//     );

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleClickOutside
//       );

//       document.removeEventListener(
//         "keydown",
//         handleEscape
//       );
//     };
//   }, []);

//   // ==========================================================
//   // COPY WORKSPACE ID
//   // ==========================================================

//   const handleCopyWorkspaceId = async () => {
//     if (!currentWorkspaceId) return;

//     try {
//       if (!navigator.clipboard?.writeText) {
//         throw new Error("Clipboard is not available");
//       }

//       await navigator.clipboard.writeText(
//         String(currentWorkspaceId)
//       );

//       setCopied(true);

//       window.setTimeout(() => {
//         setCopied(false);
//       }, 1400);
//     } catch (error) {
//       console.error("Unable to copy workspace ID:", error);
//     }
//   };

//   // ==========================================================
//   // PAGE ACTIONS
//   // ==========================================================

//   const renderAction = (mobileRow = false) => {
//     const labelCls = mobileRow ? "" : "hidden sm:inline";
//     const lgLabelCls = mobileRow ? "" : "hidden lg:inline";
//     const clearCacheHide = mobileRow ? "" : "max-sm:hidden";
//     switch (cfg.action) {
//       case "new-agent":
//         return (
//           <button
//             type="button"
//             onClick={() => navigate("/agents/create")}
//             aria-label="New Agent"
//             className={primaryBtn}
//           >
//             <Plus size={16} strokeWidth={2.4} />
//             <span className={labelCls}>
//               New Agent
//             </span>
//           </button>
//         );

//       case "new-campaign":
//         return (
//           <button
//             type="button"
//             onClick={() => navigate("/outbound/new")}
//             aria-label="New Campaign"
//             className={primaryBtn}
//           >
//             <Plus size={16} strokeWidth={2.4} />
//             <span className={labelCls}>
//               New Campaign
//             </span>
//           </button>
//         );

//       case "kb-create":
//         return (
//           <>
//             <button
//               type="button"
//               aria-label="Guide"
//               onClick={startTour}
//               className={`${iconBtn} !text-cyan-500 ${
//                 mobileRow ? "shrink-0" : ""
//               }`}
//             >
//               <Compass size={16} />
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-create")}
//               aria-label="Create Knowledge Base"
//               className={`${primaryBtn} ${
//                 mobileRow
//                   ? "order-first min-w-0 flex-1 justify-center !px-3"
//                   : ""
//               }`}
//             >
//               <Plus size={16} strokeWidth={2.4} />
//               <span className={labelCls}>
//                 {mobileRow ? (
//                   <>
//                     <span className="max-[419px]:hidden">
//                       Create Knowledge Base
//                     </span>
//                     <span className="min-[420px]:hidden">Create</span>
//                   </>
//                 ) : (
//                   "Create Knowledge Base"
//                 )}
//               </span>
//             </button>
//           </>
//         );

//       case "kb-detail":
//         return (
//           <div
//             className={
//               mobileRow
//                 ? "contents"
//                 : "flex items-center gap-1.5 sm:gap-2"
//             }
//           >
//             <button
//               type="button"
//               onClick={emit("kb-refresh")}
//               aria-label="Refresh"
//               className={outlineBtn}
//             >
//               <RefreshCw size={14} />
//               <span className={lgLabelCls}>
//                 Refresh
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-clear-cache")}
//               aria-label="Clear cache"
//               className={`${outlineBtn} ${clearCacheHide}`}
//             >
//               <Zap size={14} />
//               <span className={lgLabelCls}>
//                 Clear cache
//               </span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-exclusions")}
//               className={outlineBtn}
//             >
//               <Filter size={14} />
//               <span>Exclusions</span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-delete")}
//               className={`${outlineBtn} hover:!border-red-200 hover:!bg-red-50 hover:!text-red-500 dark:hover:!border-red-500/30 dark:hover:!bg-red-500/10 dark:hover:!text-red-400`}
//             >
//               <Trash2 size={14} />
//               <span>Delete</span>
//             </button>

//             <button
//               type="button"
//               onClick={emit("kb-add-source")}
//               aria-label="Add Source"
//               className={`${primaryBtn} !h-9 !px-3 sm:!px-4 !text-[13px] ${
//                 mobileRow ? "order-first" : ""
//               }`}
//             >
//               <Plus size={15} strokeWidth={2.6} />
//               <span className={labelCls}>Add Source</span>
//             </button>
//           </div>
//         );

//       case "calls":
//         return (
//           <div className="flex items-center gap-1.5 sm:gap-2">
//             <button
//               type="button"
//               onClick={emit("calls-refresh")}
//               aria-label="Refresh"
//               className={outlineBtn}
//             >
//               <RefreshCw size={14} />
//               <span className={lgLabelCls}>
//                 Refresh
//               </span>
//             </button>

//             <button
//               type="button"
//               aria-label="History"
//               onClick={emit("calls-history")}
//               className={`${outlineBtn} !px-2.5`}
//             >
//               <History size={15} />
//             </button>

//             <button
//               type="button"
//               aria-label="Guide"
//               onClick={startTour}
//               className={`${iconBtn} !text-cyan-500`}
//             >
//               <Compass size={16} />
//             </button>

//             {/* <button
//               type="button"
//               onClick={emit("calls-export")}
//               className={outlineBtn}
//             >
//               <Download size={14} />
//               <span className={lgLabelCls}>
//                 Export
//               </span>
//             </button> */}
//           </div>
//         );

//       default:
//         return null;
//     }
//   };

//   // ==========================================================
//   // JSX
//   // ==========================================================

//   return (
//     <>
//     <motion.header
//       initial={{ y: -18, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{
//         duration: 0.45,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className="sticky top-0 z-30 border-b border-black/10 bg-white/95 antialiased backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#080a0d]/95"
//     >
//       <div className="flex min-h-[56px] items-center justify-between gap-2 px-3 sm:min-h-[72px] sm:gap-4 sm:px-6">
//       {/* LEFT: MENU BUTTON (mobile) + TITLE + SUBTITLE */}

//       <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none sm:shrink-0">
//         <button
//           type="button"
//           onClick={onMenuClick}
//           aria-label="Open menu"
//           className={`${iconBtn} shrink-0 lg:hidden`}
//         >
//           <Menu size={20} />
//         </button>

//         <div className="min-w-0 flex-1 sm:flex-none">
//           <motion.h2
//             key={cfg.title}
//             initial={{ opacity: 0, y: 5 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.22 }}
//             className="flex min-w-0 items-center gap-2 text-[16px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
//           >
//             <span
//               className="max-w-full truncate sm:max-w-[280px]"
//               title={cfg.title}
//             >
//               {cfg.title}
//             </span>

//             <Info
//               size={14}
//               strokeWidth={2}
//               className="hidden shrink-0 text-zinc-400 sm:block dark:text-zinc-500"
//             />
//           </motion.h2>

//           <motion.div
//             key={`${cfg.title}-${cfg.subtitle}`}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.08 }}
//             className="mt-1 hidden items-center gap-2 text-[12px] text-zinc-600 sm:flex dark:text-zinc-400"
//           >
//             {cfg.subtitle && (
//               <>
//                 <span className="hidden sm:inline">
//                   {cfg.subtitle}
//                 </span>

//                 {currentWorkspaceId && (
//                   <span className="hidden text-zinc-400 sm:inline">
//                     ·
//                   </span>
//                 )}
//               </>
//             )}

//             <span className="max-w-[110px] truncate font-mono text-[11px] font-medium tracking-tight text-zinc-500 sm:max-w-none">
//               # {currentWorkspaceId || "Workspace ID unavailable"}
//             </span>

//             {currentWorkspaceId && (
//               <button
//                 type="button"
//                 aria-label="Copy workspace ID"
//                 onClick={handleCopyWorkspaceId}
//                 className="shrink-0 rounded p-0.5 text-zinc-400 transition-colors hover:bg-black/5 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-zinc-200"
//               >
//                 {copied ? (
//                   <Check
//                     size={11}
//                     className="text-emerald-500"
//                     strokeWidth={3}
//                   />
//                 ) : (
//                   <Copy size={11} />
//                 )}
//               </button>
//             )}
//           </motion.div>
//         </div>
//       </div>

//       {/* RIGHT */}

//       <div className="flex shrink-0 items-center justify-end gap-1 sm:min-w-0 sm:flex-1 sm:gap-2.5">
//         {/* SEARCH */}

//         {cfg.search && (
//           <AnimatePresence initial={false} mode="wait">
//             {searchOpen ? (
//               <motion.div
//                 key="search-open"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.15 }}
//                 className="fixed inset-x-3 top-3 z-50 flex h-11 items-center gap-2 rounded-lg border border-cyan-500/40 bg-white px-3 shadow-xl ring-2 ring-cyan-500/15 md:static md:inset-auto md:z-auto md:h-9 md:w-60 md:overflow-hidden md:shadow-none dark:bg-[#0D0F12]"
//               >
//                 <Search
//                   size={15}
//                   className="shrink-0 text-zinc-400"
//                 />

//                 <input
//                   ref={searchRef}
//                   value={query}
//                   onChange={(event) =>
//                     setQuery(event.target.value)
//                   }
//                   onKeyDown={(event) => {
//                     if (event.key === "Enter") {
//                       window.dispatchEvent(
//                         new CustomEvent("global-search", {
//                           detail: { query },
//                         })
//                       );
//                     }
//                   }}
//                   placeholder="Search..."
//                   aria-label="Search"
//                   className="min-w-0 flex-1 bg-transparent text-base font-medium text-zinc-800 outline-none placeholder:text-zinc-400 md:text-[13px] dark:text-zinc-100"
//                 />

//                 <kbd className="hidden rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-500 md:inline dark:border-white/10 dark:bg-white/5">
//                   Esc
//                 </kbd>

//                 <button
//                   type="button"
//                   aria-label="Close search"
//                   onClick={() => setSearchOpen(false)}
//                   className="shrink-0 text-zinc-400 md:hidden"
//                 >
//                   <X size={16} />
//                 </button>
//               </motion.div>
//             ) : (
//               <motion.button
//                 key="search-closed"
//                 type="button"
//                 aria-label="Search"
//                 onClick={() => setSearchOpen(true)}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 className={iconBtn}
//               >
//                 <Search size={17} />
//               </motion.button>
//             )}
//           </AnimatePresence>
//         )}

//         {/* CREDITS */}

//         {Number.isFinite(headerCredits) && (
//           <button
//             type="button"
//             onClick={() => navigate("/billing")}
//             title="View billing and credits"
//             className={`${
//               isKb ? "max-sm:hidden" : "hidden sm:inline-flex"
//             } ${outlineBtn}`}
//           >
//             <Coins size={14} className="text-cyan-500" />

//             <span>
//               {headerCredits.toLocaleString("en-IN", {
//                 maximumFractionDigits: 3,
//               })}{" "}
//               credits
//             </span>
//           </button>
//         )}

//         {/* THEME */}

//         <button
//           type="button"
//           onClick={onThemeToggle}
//           aria-label="Toggle Theme"
//           className="hidden h-9 w-9 items-center justify-center rounded-lg border border-black/10 bg-white text-zinc-500 transition hover:bg-zinc-50 hover:text-zinc-800 sm:flex dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100"
//         >
//           {theme === "dark" ? (
//             <Moon size={16} />
//           ) : (
//             <Sun size={16} />
//           )}
//         </button>

//         {/* ASK Jeeva */}

//         <button
//           type="button"
//           onClick={emit("ask-Jeeva-open")}
//           className="relative hidden h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 sm:inline-flex dark:text-cyan-400"
//         >
//           <Sparkles size={14} />
//           <span>Ask Jeeva</span>

//           {cfg.askDot && (
//             <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
//           )}
//         </button>

//         {/* TAKE THE TOUR */}

//         {showTourPill && (
//           <button
//             type="button"
//             onClick={startTour}
//             className="hidden h-9 items-center gap-2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-cyan-400/10 pl-3 pr-2 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 xl:inline-flex dark:text-cyan-400"
//           >
//             <Compass size={14} />

//             <span>Take the tour</span>

//             <span
//               role="button"
//               aria-label="Dismiss tour"
//               onClick={dismissPill}
//               className="ml-0.5 rounded-full p-0.5 text-cyan-500/70 transition hover:bg-cyan-400/20 hover:text-cyan-500"
//             >
//               <X size={12} />
//             </span>
//           </button>
//         )}

//         {/* HELP */}

//         <button
//           type="button"
//           aria-label="Help"
//           onClick={emit("open-help")}
//           className={`${iconBtn} max-sm:hidden`}
//         >
//           <HelpCircle size={17} />
//           <Dot />
//         </button>

//         {/* NOTIFICATIONS */}

//         <div className="sm:relative" ref={notificationRef}>
//           <button
//             type="button"
//             aria-label="Notifications"
//             aria-expanded={notificationOpen}
//             onClick={() =>
//               setNotificationOpen((previous) => !previous)
//             }
//             className={iconBtn}
//           >
//             <Bell size={17} />

//             {unreadCount > 0 && (
//               <span className="absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-bold text-slate-950 ring-2 ring-white dark:ring-[#080a0d]">
//                 {unreadCount > 9 ? "9+" : unreadCount}
//               </span>
//             )}
//           </button>

//           {notificationOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -8, scale: 0.97 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               transition={{ duration: 0.18 }}
//               className="absolute inset-x-3 top-[calc(100%+8px)] z-[100] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[340px] dark:border-white/10 dark:bg-[#141519]"
//             >
//               <div className="flex items-center justify-between border-b border-black/5 px-4 py-3 dark:border-white/[0.06]">
//                 <div className="flex items-center gap-2">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10">
//                     <Bell
//                       size={15}
//                       className="text-cyan-500"
//                     />
//                   </div>

//                   <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
//                     Notifications
//                   </span>

//                   {unreadCount > 0 && (
//                     <span className="flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-cyan-500 px-1 text-[10px] font-bold text-white">
//                       {unreadCount}
//                     </span>
//                   )}
//                 </div>
//               </div>

//               <div className="flex items-center gap-2 px-4 py-2.5">
//                 <button
//                   type="button"
//                   onClick={markAllRead}
//                   disabled={unreadCount === 0}
//                   className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
//                 >
//                   <Check size={12} />
//                   Mark all read
//                 </button>

//                 <button
//                   type="button"
//                   onClick={clearAllNotifications}
//                   disabled={notifications.length === 0}
//                   className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
//                 >
//                   <Trash2 size={12} />
//                   Clear all
//                 </button>
//               </div>

//               <div className="max-h-[320px] overflow-y-auto">
//                 {notifications.length === 0 ? (
//                   <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
//                     <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-white/5">
//                       <Bell
//                         size={20}
//                         className="text-zinc-400"
//                       />
//                     </div>

//                     <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
//                       All caught up!
//                     </p>

//                     <p className="mt-1 text-xs text-zinc-500">
//                       You have no notifications right now.
//                     </p>
//                   </div>
//                 ) : (
//                   notifications.map((notification) => (
//                     <button
//                       key={notification.id}
//                       type="button"
//                       onClick={() =>
//                         markNotificationRead(notification.id)
//                       }
//                       className={`relative flex w-full gap-3 border-b border-black/[0.04] px-4 py-3 text-left transition hover:bg-zinc-50 dark:border-white/[0.04] dark:hover:bg-white/[0.03] ${
//                         !notification.read
//                           ? "bg-zinc-50 dark:bg-white/[0.025]"
//                           : "bg-white dark:bg-[#141519]"
//                       }`}
//                     >
//                       <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
//                         <AlertTriangle
//                           size={16}
//                           className="text-amber-500"
//                         />
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-center justify-between gap-2">
//                           <p className="truncate text-[12px] font-bold text-zinc-800 dark:text-zinc-100">
//                             {notification.title}
//                           </p>

//                           {!notification.read && (
//                             <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
//                           )}
//                         </div>

//                         <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
//                           {notification.message}
//                         </p>

//                         <p className="mt-1.5 text-[10px] text-zinc-400 dark:text-zinc-500">
//                           {notification.time}
//                         </p>
//                       </div>
//                     </button>
//                   ))
//                 )}
//               </div>

//               <div className="border-t border-black/[0.06] px-4 py-3 text-center dark:border-white/[0.06]">
//                 <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
//                   {notifications.length === 0
//                     ? "No notifications"
//                     : `All ${notifications.length} notification${
//                         notifications.length !== 1 ? "s" : ""
//                       } shown`}
//                 </p>
//               </div>
//             </motion.div>
//           )}
//         </div>

//         {/* PAGE-SPECIFIC ACTIONS */}

//         <div
//           className={`hidden items-center gap-2 ${
//             isKbDetail ? "xl:flex" : "sm:flex"
//           }`}
//         >
//           {renderAction()}
//         </div>
//       </div>

//       </div>

//       {/* POPOVERS */}

//       <AnimatePresence>
//         {tourOpen && cfg.tour && (
//           <TourPopover
//             name={cfg.tour}
//             onLater={closeTour}
//             onStart={startTour}
//           />
//         )}

//         {nudgeOpen && (
//           <NudgePopover
//             onClose={closeNudge}
//             onYes={() => {
//               closeNudge();

//               window.dispatchEvent(
//                 new CustomEvent("ask-Jeeva-open", {
//                   detail: {
//                     prompt: "Help me import a contact list",
//                   },
//                 })
//               );
//             }}
//           />
//         )}
//       </AnimatePresence>
//     </motion.header>

//     {/* MOBILE ACTION ROW (scrolls away with the page) */}
//     {(cfg.action || Number.isFinite(headerCredits)) && (
//       <div
//         className={`flex items-center gap-2 border-b border-black/5 bg-white/60 px-3 py-2 ${
//           isKbDetail ? "xl:hidden" : "sm:hidden"
//         } dark:border-white/5 dark:bg-[#080a0d]/60 ${
//           isKbDetail
//             ? "flex-wrap [&>*]:shrink-0"
//             : isKb
//             ? "flex-nowrap"
//             : "overflow-x-auto [&>*]:shrink-0"
//         }`}
//       >
//         {/* Knowledge Base: page actions come first */}
//         {isKb && renderAction(true)}

//         {Number.isFinite(headerCredits) && (
//           <button
//             type="button"
//             onClick={() => navigate("/billing")}
//             className={`${outlineBtn} shrink-0 ${
//               isKbDetail ? "sm:hidden" : ""
//             }`}
//           >
//             <Coins size={14} className="text-cyan-500" />
//             <span>
//               {headerCredits.toLocaleString("en-IN", {
//                 maximumFractionDigits: 3,
//               })}
//             </span>
//           </button>
//         )}

//         <button
//           type="button"
//           onClick={emit("ask-Jeeva-open")}
//           aria-label="Ask Jeeva"
//           className={`${outlineBtn} shrink-0 !border-cyan-400/30 !bg-cyan-400/10 !text-cyan-600 dark:!text-cyan-400 ${
//             isKb ? "w-9 justify-center !px-0" : ""
//           } ${isKbDetail ? "sm:hidden" : ""}`}
//         >
//           <Sparkles size={14} />
//           <span className={isKb ? "sr-only" : ""}>Ask Jeeva</span>
//         </button>

//         {!isKb && renderAction(true)}
//       </div>
//     )}
//     </>
//   );
// }

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Bell,
  Plus,
  Search,
  Copy,
  Check,
  Info,
  HelpCircle,
  RefreshCw,
  Trash2,
  Filter,
  Zap,
  Sun,
  Moon,
  AlertTriangle,
  Sparkles,
  Compass,
  X,
  Coins,
  History,
  Download,
  Menu,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import billingApi from "../pages/admin/billing/billingApi";
import NotificationBell from "./notifications/NotificationBell";
import { normalizeRole } from "../utils/permissionModules";

// ============================================================
// SMALL HELPERS
// ============================================================

const emit = (name, detail) => () =>
  window.dispatchEvent(new CustomEvent(name, { detail }));

const lsGet = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const lsSet = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
};

const readStoredObject = (key) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

// ============================================================
// AUTHENTICATED USER
// ============================================================

function getAuthContext() {
  const auth = readStoredObject("JeevaAI_auth") || {};
  const authUser = auth.user || {};

  const savedUser = readStoredObject("JeevaAI_user") || {};
  const legacyUser = readStoredObject("user") || {};

  const user = {
    ...legacyUser,
    ...savedUser,
    ...authUser,
  };

  const role = normalizeRole(
    auth.role || user.role || user.user_role
  );

  const fullName =
    user.full_name ||
    user.name ||
    [user.first_name, user.last_name]
      .filter(Boolean)
      .join(" ") ||
    user.email ||
    "Guest User";

  const organization =
    user.organization_name ||
    user.organization ||
    user.organizationName ||
    auth.organization ||
    user.company ||
    user.companyName ||
    "JeevaAI";

  // Do not assume client_id is a workspace ID.
  // Use only an explicitly supplied workspace_id.
  const workspaceId =
    user.workspace_id ||
    auth.workspace_id ||
    null;

  return {
    user: {
      ...user,
      name: fullName,
      role,
      organization,
    },
    role,
    organization,
    workspaceId,
  };
}

function useAuthenticatedUser() {
  const [authContext, setAuthContext] = useState(() =>
    getAuthContext()
  );

  useEffect(() => {
    const updateAuth = () => {
      setAuthContext(getAuthContext());
    };

    window.addEventListener("storage", updateAuth);
    window.addEventListener("auth-updated", updateAuth);
    window.addEventListener("JeevaAI-auth-changed", updateAuth);

    return () => {
      window.removeEventListener("storage", updateAuth);
      window.removeEventListener("auth-updated", updateAuth);
      window.removeEventListener(
        "JeevaAI-auth-changed",
        updateAuth
      );
    };
  }, []);

  return authContext;
}

// ============================================================
// META COUNTS
// ============================================================

/*
Pages can publish counts like:

window.__agentsMeta = { total: 1 };

window.dispatchEvent(
  new CustomEvent("agents-meta", {
    detail: { total: 1 }
  })
);
*/

function useMeta(key) {
  const globalKey = `__${key}Meta`;

  const [meta, setMeta] = useState(
    () =>
      (typeof window !== "undefined" && window[globalKey]) || {}
  );

  useEffect(() => {
    const onMeta = (event) => {
      setMeta({
        ...(event.detail || window[globalKey] || {}),
      });
    };

    window.addEventListener(`${key}-meta`, onMeta);

    return () => {
      window.removeEventListener(`${key}-meta`, onMeta);
    };
  }, [key, globalKey]);

  return meta;
}

const countText = (total, singular, plural, fallback) => {
  if (typeof total !== "number") return fallback;

  return `${total} ${total === 1 ? singular : plural}`;
};

// ============================================================
// ROUTE CONFIG
// ============================================================

function useRouteConfig(meta, role) {
  const { pathname: raw } = useLocation();

  const pathname =
    raw.length > 1 ? raw.replace(/\/+$/, "") : raw;

  const isSuperadmin = role === "superadmin";
  const isAdmin = role === "admin";
  const isUser = role === "user";

  const isDashboard =
    pathname === "/dashboard" ||
    pathname === "/superadmin/dashboard" ||
    pathname === "/admin/dashboard" ||
    pathname === "/user/dashboard";

  const dashboardTitles = {
    superadmin: "Superadmin Dashboard",
    admin: "Admin Dashboard",
    user: "Dashboard",
  };

  const base = {
    title: "Dashboard",
    subtitle: "Overview of your voice AI platform",
    search: true,
    action: null,
    tour: null,
    nudge: false,
    askDot: false,
    kind: "default",
  };

  // ==========================================================
  // DASHBOARDS
  // ==========================================================

  if (isDashboard) {
    return {
      ...base,
      title: dashboardTitles[role] || "Dashboard",
      subtitle:
        isSuperadmin
          ? "Monitor and manage the entire Ravan AI platform"
          : isAdmin
          ? "Manage your organization and voice AI operations"
          : "Your voice AI workspace overview",
      action: isAdmin ? "new-agent" : null,
    };
  }

  // ==========================================================
  // SUPERADMIN MODULES
  // ==========================================================

  if (isSuperadmin) {
    // Organizations
    if (
      pathname === "/superadmin/organizations" ||
      pathname.startsWith("/superadmin/organizations/")
    ) {
      const isDetail =
        pathname !== "/superadmin/organizations";

      return {
        ...base,
        title: isDetail
          ? "Organization Details"
          : "Organizations",
        subtitle: isDetail
          ? "View organization information and account activity"
          : "Manage all organizations registered on the platform",
        search: true,
        action: null,
        kind: isDetail ? "organization-detail" : "organizations",
      };
    }

    // Platform Users
    if (
      pathname === "/superadmin/users" ||
      pathname.startsWith("/superadmin/users/")
    ) {
      const isDetail = pathname !== "/superadmin/users";

      return {
        ...base,
        title: isDetail ? "User Details" : "Platform Users",
        subtitle: isDetail
          ? "Review platform user information and permissions"
          : "Manage users and their platform access",
        search: true,
        action: null,
        kind: isDetail ? "user-detail" : "platform-users",
      };
    }

    // Credits
    if (pathname === "/superadmin/credits") {
      return {
        ...base,
        title: "Credits",
        subtitle:
          "Manage organization credits, balances and usage",
        search: false,
        action: null,
        kind: "platform-credits",
      };
    }

    // Transactions
    if (pathname === "/superadmin/transactions") {
      return {
        ...base,
        title: "Transactions",
        subtitle:
          "Monitor credit transactions across organizations",
        search: false,
        action: null,
        kind: "platform-transactions",
      };
    }

    // Platform Analytics
    if (
      pathname === "/superadmin/analytics" ||
      pathname.startsWith("/superadmin/analytics/")
    ) {
      return {
        ...base,
        title: "Platform Analytics",
        subtitle:
          "Analyze platform performance and organization activity",
        search: false,
        action: null,
        kind: "platform-analytics",
      };
    }

    // Audit Logs
    if (pathname === "/superadmin/audit-logs") {
      return {
        ...base,
        title: "Audit Logs",
        subtitle:
          "Monitor administrative actions and platform activity",
        search: false,
        action: null,
        kind: "audit-logs",
      };
    }

    // Superadmin Profile
    if (
      pathname === "/superadmin/profile" ||
      pathname === "/profile"
    ) {
      return {
        ...base,
        title: "Profile",
        subtitle: "Manage your Superadmin account information",
        search: false,
        action: null,
        kind: "superadmin-profile",
      };
    }

    // Superadmin Settings
    if (pathname === "/superadmin/settings") {
      return {
        ...base,
        title: "Platform Settings",
        subtitle: "Manage platform-level settings",
        search: false,
        action: null,
        kind: "platform-settings",
      };
    }
  }

  // ==========================================================
  // ADMIN MODULES
  // ==========================================================

  if (isAdmin) {
    // Organization
    if (
      pathname === "/organization" ||
      pathname === "/admin/organization" ||
      pathname === "/admin/organizations"
    ) {
      return {
        ...base,
        title: "Organization",
        subtitle:
          "Manage your organization profile and configuration",
        search: false,
        action: null,
        kind: "organization",
      };
    }

    // Users
    if (
      pathname === "/users" ||
      pathname === "/admin/users"
    ) {
      return {
        ...base,
        title: "Users",
        subtitle:
          "Manage organization users and their access permissions",
        search: true,
        action: null,
        kind: "users",
      };
    }

    // Agents
    if (pathname === "/agents") {
      return {
        ...base,
        title: "Agents",
        subtitle: countText(
          meta.agents.total,
          "total agent",
          "total agents",
          "Manage your voice AI agents"
        ),
        search: true,
        action: "new-agent",
        kind: "agents",
      };
    }

    if (
      pathname === "/agents/create" ||
      pathname === "/agents/new"
    ) {
      return {
        ...base,
        title: "Create Agent",
        subtitle: "Build a new AI assistant",
        search: false,
        action: null,
        kind: "agent-create",
      };
    }

    if (pathname.startsWith("/agents/")) {
      return {
        ...base,
        title: "Agent Details",
        subtitle: "View and manage your AI agent",
        search: false,
        action: null,
        kind: "agent-detail",
      };
    }

    // Knowledge Base
    if (pathname === "/knowledge-base") {
      return {
        ...base,
        title: "Knowledge Base",
        subtitle: countText(
          meta.kb.total,
          "knowledge base",
          "knowledge bases",
          "Manage your knowledge bases and sources"
        ),
        search: true,
        action: "kb-create",
        kind: "kb-list",
      };
    }

    if (pathname.startsWith("/knowledge-base/")) {
      return {
        ...base,
        title:
          meta.kb.name ||
          pathname.split("/").filter(Boolean)[1] ||
          "Knowledge Base",
        subtitle: "Manage knowledge base sources and settings",
        search: false,
        action: "kb-detail",
        kind: "kb-detail",
      };
    }

    // Functions
    if (
      pathname === "/functions" ||
      pathname.startsWith("/functions/")
    ) {
      return {
        ...base,
        title: "Functions",
        subtitle:
          "Manage custom functions and agent capabilities",
        search: true,
        action: null,
        kind: "functions",
      };
    }

    // Inbound
    if (
      pathname === "/inbound" ||
      pathname === "/inbound-calls"
    ) {
      return {
        ...base,
        title: "Inbound Calls",
        subtitle:
          "Manage inbound call routing and dispatch rules",
        search: false,
        action: null,
        kind: "inbound",
      };
    }

    // Outbound / Campaigns
    if (
      pathname === "/outbound" ||
      pathname === "/campaigns"
    ) {
      return {
        ...base,
        title:
          pathname === "/outbound" ? "Outbound" : "Campaigns",
        subtitle: countText(
          meta.campaigns.total,
          "total campaign",
          "total campaigns",
          "Manage your outbound campaigns"
        ),
        search: true,
        action: "new-campaign",
        kind: "campaigns",
      };
    }

    if (
      pathname === "/outbound/new" ||
      pathname === "/campaigns/new"
    ) {
      return {
        ...base,
        title: "New Campaign",
        subtitle: "Create a new outbound campaign",
        search: false,
        action: null,
        kind: "campaign-create",
      };
    }

    if (
      pathname.startsWith("/outbound/") ||
      pathname.startsWith("/campaigns/")
    ) {
      return {
        ...base,
        title: "Campaign Details",
        subtitle: "View and manage your campaign",
        search: false,
        action: null,
        kind: "campaign-detail",
      };
    }

    // Contacts
    if (pathname === "/contacts") {
      return {
        ...base,
        title: "Contacts",
        subtitle:
          "Manage your global contact list and campaign assignments",
        search: false,
        action: null,
        nudge: true,
        askDot: true,
        kind: "contacts",
      };
    }

    // Calls
    if (
      pathname === "/calls" ||
      pathname === "/call-sessions"
    ) {
      return {
        ...base,
        title: "All Calls History",
        subtitle: countText(
          meta.calls.total,
          "call total",
          "calls total",
          "Review call logs and recordings"
        ),
        search: true,
        action: "calls",
        tour: "Call history",
        kind: "calls",
      };
    }

    // Integrations
    if (
      pathname === "/integrations" ||
      pathname.startsWith("/integrations/")
    ) {
      return {
        ...base,
        title: "Integrations",
        subtitle:
          "Connect and manage external tools that power your agents",
        search: false,
        action: null,
        tour: "Integrations",
        askDot: true,
        kind: "integrations",
      };
    }

    // Phone Numbers
    if (
      pathname === "/phone-numbers" ||
      pathname === "/phone-number"
    ) {
      return {
        ...base,
        title: "Phone Numbers",
        subtitle:
          "Connect a provider, buy numbers, and route calls to AI agents",
        search: false,
        action: null,
        tour: "Phone numbers",
        askDot: true,
        kind: "phone-numbers",
      };
    }

    // Analytics
    if (
      pathname === "/analytics" ||
      pathname.startsWith("/analytics/")
    ) {
      return {
        ...base,
        title: "Analytics",
        subtitle:
          "Track calls, performance, usage and agent activity",
        search: false,
        action: null,
        kind: "analytics",
      };
    }

    // Billing
    if (pathname === "/billing") {
      return {
        ...base,
        title: "Billing & Credits",
        subtitle:
          "Manage your organization's credits, plan and usage",
        search: false,
        action: null,
        askDot: true,
        kind: "billing",
      };
    }

    // Webhooks
    if (
      pathname === "/webhooks" ||
      pathname.startsWith("/webhooks/")
    ) {
      return {
        ...base,
        title: "Webhooks",
        subtitle:
          "Configure and manage webhook integrations",
        search: true,
        action: null,
        kind: "webhooks",
      };
    }

    // API Keys
    if (
      pathname === "/api-keys" ||
      pathname.startsWith("/api-keys/")
    ) {
      return {
        ...base,
        title: "API Keys",
        subtitle:
          "Manage API credentials and access",
        search: false,
        action: null,
        kind: "api-keys",
      };
    }

    // Admin Profile
    if (pathname === "/profile") {
      return {
        ...base,
        title: "Profile",
        subtitle: "Manage your personal account information",
        search: false,
        action: null,
        kind: "admin-profile",
      };
    }

    // Admin Settings
    if (pathname === "/settings") {
      return {
        ...base,
        title: "Settings",
        subtitle: "Manage your account preferences",
        search: false,
        action: null,
        kind: "settings",
      };
    }
  }

  // ==========================================================
  // USER MODULES
  // ==========================================================

  if (isUser) {
    if (pathname === "/profile") {
      return {
        ...base,
        title: "Profile",
        subtitle: "Manage your personal account information",
        search: false,
        action: null,
      };
    }

    if (
      pathname === "/my-agents" ||
      pathname === "/user/agents"
    ) {
      return {
        ...base,
        title: "My Agents",
        subtitle: "View your available AI agents",
        search: true,
        action: null,
      };
    }

    if (
      pathname === "/my-campaigns" ||
      pathname === "/user/campaigns"
    ) {
      return {
        ...base,
        title: "My Campaigns",
        subtitle: "View your campaign activity",
        search: true,
        action: null,
      };
    }

    if (
      pathname === "/my-calls" ||
      pathname === "/user/calls"
    ) {
      return {
        ...base,
        title: "My Calls",
        subtitle: "Review your call history",
        search: true,
        action: null,
      };
    }
  }

  // ==========================================================
  // SHARED FALLBACK ROUTES
  // ==========================================================

  if (pathname === "/settings") {
    return {
      ...base,
      title: "Settings",
      subtitle: "Manage your account preferences",
      search: false,
      action: null,
    };
  }

  if (
    pathname === "/self-learning" ||
    pathname.startsWith("/self-learning/")
  ) {
    return {
      ...base,
      title: "Self Learning",
      subtitle: "Review AI learning suggestions from call feedback",
      search: false,
      action: null,
    };
  }

  if (pathname === "/profile") {
    return {
      ...base,
      title: "Profile",
      subtitle: "Manage your profile information",
      search: false,
      action: null,
    };
  }

  return base;
}

// ============================================================
// SHARED STYLES
// ============================================================

const outlineBtn =
  "inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-black/10 bg-white px-3 text-[13px] font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/5";

const primaryBtn =
  "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-400 px-5 max-sm:px-3 text-[14px] font-semibold text-slate-950 shadow-[0_0_0_1px_rgba(34,211,238,0.25)] transition hover:bg-cyan-300";

const iconBtn =
  "relative flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-black/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100";

const Dot = () => (
  <span className="absolute right-1 top-1 h-[7px] w-[7px] rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
);

// ============================================================
// TOUR POPOVER
// ============================================================

function TourPopover({ name, onLater, onStart }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18 }}
      className="absolute right-3 top-[calc(100%+10px)] z-50 w-[320px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-4 shadow-2xl sm:right-6 dark:bg-[#15161A]"
    >
      <span className="absolute -top-1.5 right-14 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[150px] dark:bg-[#15161A]" />

      <button
        type="button"
        aria-label="Close"
        onClick={onLater}
        className="absolute right-3 top-3 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
      >
        <X size={15} />
      </button>

      <div className="flex gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-500">
          <Compass size={16} />
        </div>

        <div className="min-w-0 pr-4">
          <p className="text-[14px] font-bold text-zinc-900 dark:text-zinc-50">
            New to {name}?
          </p>

          <p className="mt-1.5 text-[12px] leading-relaxed text-zinc-500 dark:text-zinc-400">
            A step-by-step tour shows how this page works, from
            start to finish. Look for Guide me buttons for the
            details of each part.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onLater}
          className="rounded-lg px-3 py-1.5 text-[12px] font-medium text-zinc-500 transition hover:text-zinc-800 dark:hover:text-zinc-200"
        >
          Later
        </button>

        <button
          type="button"
          onClick={onStart}
          className="rounded-lg bg-cyan-400 px-3.5 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
        >
          Start the tour
        </button>
      </div>
    </motion.div>
  );
}

// ============================================================
// NUDGE POPOVER
// ============================================================

function NudgePopover({ onClose, onYes }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18 }}
      className="absolute right-3 top-[calc(100%+6px)] z-50 w-[250px] max-w-[calc(100vw-24px)] rounded-xl border border-cyan-400/20 bg-white p-3.5 shadow-2xl sm:right-[250px] dark:bg-[#15161A]"
    >
      <span className="absolute -top-1.5 right-8 h-3 w-3 rotate-45 border-l border-t border-cyan-400/20 bg-white sm:right-[70px] dark:bg-[#15161A]" />

      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-2.5 top-2.5 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
      >
        <X size={14} />
      </button>

      <p className="pr-5 text-[13px] font-medium leading-snug text-zinc-800 dark:text-zinc-100">
        No contacts yet — want help importing a list?
      </p>

      <button
        type="button"
        onClick={onYes}
        className="mt-3 rounded-lg bg-cyan-400 px-3 py-1.5 text-[12px] font-bold text-slate-950 transition hover:bg-cyan-300"
      >
        Yes, help me
      </button>
    </motion.div>
  );
}

// ============================================================
// HEADER
// ============================================================

export default function Header({
  onThemeToggle,
  theme,
  credits = null,
  workspaceId,
  onMenuClick,
}) {
  // ==========================================================
  // AUTH
  // ==========================================================

  const authContext = useAuthenticatedUser();

  const user = authContext.user;
  const role = authContext.role;

  const currentWorkspaceId =
    workspaceId || authContext.workspaceId || null;

  // ==========================================================
  // META
  // ==========================================================

  const meta = {
    agents: useMeta("agents"),
    kb: useMeta("kb"),
    campaigns: useMeta("campaigns"),
    calls: useMeta("calls"),
  };

  const cfg = useRouteConfig(meta, role);

  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Knowledge Base pages get their own header layout
  const isKb =
    cfg.action === "kb-create" || cfg.action === "kb-detail";
  const isKbDetail = cfg.action === "kb-detail";

  // ==========================================================
  // CREDIT BALANCE
  // ==========================================================

  const [headerCredits, setHeaderCredits] = useState(
    Number.isFinite(Number(credits)) ? Number(credits) : null
  );

  useEffect(() => {
    let isMounted = true;

    const fetchCreditBalance = async () => {
      // The Admin balance endpoint resolves the logged-in
      // user's organization automatically.
      if (role !== "admin") {
        if (isMounted && Number.isFinite(Number(credits))) {
          setHeaderCredits(Number(credits));
        }
        return;
      }

      try {
        const response = await billingApi.getBalance();

        const data =
          response && response.data
            ? response.data
            : response;

        if (
          isMounted &&
          data &&
          data.credit_balance !== undefined &&
          data.credit_balance !== null
        ) {
          setHeaderCredits(Number(data.credit_balance));
        }
      } catch (error) {
        console.error(
          "Failed to fetch header credit balance:",
          error
        );
      }
    };

    fetchCreditBalance();

    return () => {
      isMounted = false;
    };
  }, [pathname, role, credits]);

  const [copied, setCopied] = useState(false);

  // ==========================================================
  // SEARCH
  // ==========================================================

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchRef = useRef(null);

  useEffect(() => {
    setSearchOpen(false);
    setQuery("");
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      searchRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (event) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k" &&
        cfg.search
      ) {
        event.preventDefault();
        setSearchOpen((previous) => !previous);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [cfg.search]);

  // ==========================================================
  // TOUR + NUDGE
  // ==========================================================

  const [pillDismissed, setPillDismissed] = useState(
    () => lsGet("Jeeva_tour_pill_dismissed") === "1"
  );

  const tourKey = `Jeeva_tour_seen:${pathname}`;
  const nudgeKey = `Jeeva_nudge_seen:${pathname}`;

  const [tourOpen, setTourOpen] = useState(false);
  const [nudgeOpen, setNudgeOpen] = useState(false);

  useEffect(() => {
    setTourOpen(
      !!cfg.tour && lsGet(tourKey) !== "1"
    );

    setNudgeOpen(
      cfg.nudge && lsGet(nudgeKey) !== "1"
    );
  }, [
    pathname,
    cfg.tour,
    cfg.nudge,
    tourKey,
    nudgeKey,
  ]);

  const closeTour = () => {
    lsSet(tourKey, "1");
    setTourOpen(false);
  };

  const startTour = useCallback(() => {
    lsSet(tourKey, "1");
    setTourOpen(false);

    window.dispatchEvent(
      new CustomEvent("start-tour", {
        detail: { path: pathname },
      })
    );
  }, [tourKey, pathname]);

  const closeNudge = () => {
    lsSet(nudgeKey, "1");
    setNudgeOpen(false);
  };

  const dismissPill = (event) => {
    event.stopPropagation();

    lsSet("Jeeva_tour_pill_dismissed", "1");
    setPillDismissed(true);
  };

  const showTourPill =
    !pillDismissed && !tourOpen;

  // ==========================================================
  // NOTIFICATIONS
  // ==========================================================

  // Real notifications will be connected after the backend
  // notification endpoints are confirmed.
  const [notifications, setNotifications] = useState([]);

  const [notificationOpen, setNotificationOpen] =
    useState(false);

  const notificationRef = useRef(null);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const markAllRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const markNotificationRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setNotificationOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  // ==========================================================
  // COPY WORKSPACE ID
  // ==========================================================

  const handleCopyWorkspaceId = async () => {
    if (!currentWorkspaceId) return;

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard is not available");
      }

      await navigator.clipboard.writeText(
        String(currentWorkspaceId)
      );

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1400);
    } catch (error) {
      console.error("Unable to copy workspace ID:", error);
    }
  };

  // ==========================================================
  // PAGE ACTIONS
  // ==========================================================

  const renderAction = (mobileRow = false) => {
    const labelCls = mobileRow ? "" : "hidden sm:inline";
    const lgLabelCls = mobileRow ? "" : "hidden lg:inline";
    const clearCacheHide = mobileRow ? "" : "max-sm:hidden";

    // Knowledge Base detail has 5 buttons, so in the header they are
    // icon-only (labels appear only on very wide screens). This stops
    // the right side from overlapping the page title.
    const kbWideLabel = mobileRow
      ? ""
      : "hidden min-[1800px]:inline";

    switch (cfg.action) {
      case "new-agent":
        return (
          <button
            type="button"
            onClick={() => navigate("/agents/create")}
            aria-label="New Agent"
            className={primaryBtn}
          >
            <Plus size={16} strokeWidth={2.4} />
            <span className={labelCls}>
              New Agent
            </span>
          </button>
        );

      case "new-campaign":
        return (
          <button
            type="button"
            onClick={() => navigate("/outbound/new")}
            aria-label="New Campaign"
            className={primaryBtn}
          >
            <Plus size={16} strokeWidth={2.4} />
            <span className={labelCls}>
              New Campaign
            </span>
          </button>
        );

      case "kb-create":
        return (
          <>
            <button
              type="button"
              aria-label="Guide"
              onClick={startTour}
              className={`${iconBtn} !text-cyan-500 ${
                mobileRow ? "shrink-0" : ""
              }`}
            >
              <Compass size={16} />
            </button>

            <button
              type="button"
              onClick={emit("kb-create")}
              aria-label="Create Knowledge Base"
              className={`${primaryBtn} ${
                mobileRow
                  ? "order-first min-w-0 flex-1 justify-center !px-3"
                  : ""
              }`}
            >
              <Plus size={16} strokeWidth={2.4} />
              <span className={labelCls}>
                {mobileRow ? (
                  <>
                    <span className="max-[419px]:hidden">
                      Create Knowledge Base
                    </span>
                    <span className="min-[420px]:hidden">Create</span>
                  </>
                ) : (
                  "Create Knowledge Base"
                )}
              </span>
            </button>
          </>
        );

      case "kb-detail":
        return (
          <div
            className={
              mobileRow
                ? "contents"
                : "flex items-center gap-1.5 sm:gap-2"
            }
          >
            <button
              type="button"
              onClick={emit("kb-refresh")}
              aria-label="Refresh"
              title="Refresh"
              className={outlineBtn}
            >
              <RefreshCw size={14} />
              <span className={kbWideLabel}>
                Refresh
              </span>
            </button>

            <button
              type="button"
              onClick={emit("kb-clear-cache")}
              aria-label="Clear cache"
              title="Clear cache"
              className={`${outlineBtn} ${clearCacheHide}`}
            >
              <Zap size={14} />
              <span className={kbWideLabel}>
                Clear cache
              </span>
            </button>

            <button
              type="button"
              onClick={emit("kb-exclusions")}
              aria-label="Exclusions"
              title="Exclusions"
              className={outlineBtn}
            >
              <Filter size={14} />
              <span className={mobileRow ? "" : kbWideLabel}>
                Exclusions
              </span>
            </button>

            <button
              type="button"
              onClick={emit("kb-delete")}
              aria-label="Delete"
              title="Delete"
              className={`${outlineBtn} hover:!border-red-200 hover:!bg-red-50 hover:!text-red-500 dark:hover:!border-red-500/30 dark:hover:!bg-red-500/10 dark:hover:!text-red-400`}
            >
              <Trash2 size={14} />
              <span className={mobileRow ? "" : kbWideLabel}>
                Delete
              </span>
            </button>

            <button
              type="button"
              onClick={emit("kb-add-source")}
              aria-label="Add Source"
              className={`${primaryBtn} !h-9 !px-3 sm:!px-4 !text-[13px] ${
                mobileRow ? "order-first" : ""
              }`}
            >
              <Plus size={15} strokeWidth={2.6} />
              <span className={labelCls}>Add Source</span>
            </button>
          </div>
        );

      case "calls":
        return (
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={emit("calls-refresh")}
              aria-label="Refresh"
              className={outlineBtn}
            >
              <RefreshCw size={14} />
              <span className={lgLabelCls}>
                Refresh
              </span>
            </button>

            <button
              type="button"
              aria-label="History"
              onClick={emit("calls-history")}
              className={`${outlineBtn} !px-2.5`}
            >
              <History size={15} />
            </button>

            <button
              type="button"
              aria-label="Guide"
              onClick={startTour}
              className={`${iconBtn} !text-cyan-500`}
            >
              <Compass size={16} />
            </button>

            {/* <button
              type="button"
              onClick={emit("calls-export")}
              className={outlineBtn}
            >
              <Download size={14} />
              <span className={lgLabelCls}>
                Export
              </span>
            </button> */}
          </div>
        );

      default:
        return null;
    }
  };

  // ==========================================================
  // JSX
  // ==========================================================

  return (
    <>
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="sticky top-0 z-30 border-b border-black/10 bg-white/95 antialiased backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#080a0d]/95"
    >
      <div className="flex min-h-[56px] items-center justify-between gap-2 px-3 sm:min-h-[72px] sm:gap-4 sm:px-6">
      {/* LEFT: MENU BUTTON (mobile) + TITLE + SUBTITLE */}

      <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none sm:shrink-0">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className={`${iconBtn} shrink-0 lg:hidden`}
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0 flex-1 sm:flex-none">
          <motion.h2
            key={cfg.title}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="flex min-w-0 items-center gap-2 text-[16px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
          >
            <span
              className="max-w-full truncate sm:max-w-[280px]"
              title={cfg.title}
            >
              {cfg.title}
            </span>

            <Info
              size={14}
              strokeWidth={2}
              className="hidden shrink-0 text-zinc-400 sm:block dark:text-zinc-500"
            />
          </motion.h2>

          <motion.div
            key={`${cfg.title}-${cfg.subtitle}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.08 }}
            className="mt-1 hidden items-center gap-2 text-[12px] text-zinc-600 sm:flex dark:text-zinc-400"
          >
            {cfg.subtitle && (
              <>
                <span className="hidden sm:inline">
                  {cfg.subtitle}
                </span>

                {currentWorkspaceId && (
                  <span className="hidden text-zinc-400 sm:inline">
                    ·
                  </span>
                )}
              </>
            )}

            <span className="max-w-[110px] truncate font-mono text-[11px] font-medium tracking-tight text-zinc-500 sm:max-w-none">
              # {currentWorkspaceId || "Workspace ID unavailable"}
            </span>

            {currentWorkspaceId && (
              <button
                type="button"
                aria-label="Copy workspace ID"
                onClick={handleCopyWorkspaceId}
                className="shrink-0 rounded p-0.5 text-zinc-400 transition-colors hover:bg-black/5 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-zinc-200"
              >
                {copied ? (
                  <Check
                    size={11}
                    className="text-emerald-500"
                    strokeWidth={3}
                  />
                ) : (
                  <Copy size={11} />
                )}
              </button>
            )}
          </motion.div>
        </div>
      </div>

      {/* RIGHT */}

      <div className="flex shrink-0 items-center justify-end gap-1 sm:min-w-0 sm:flex-1 sm:gap-2.5">
        {/* SEARCH */}

        {cfg.search && (
          <AnimatePresence initial={false} mode="wait">
            {searchOpen ? (
              <motion.div
                key="search-open"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="fixed inset-x-3 top-3 z-50 flex h-11 items-center gap-2 rounded-lg border border-cyan-500/40 bg-white px-3 shadow-xl ring-2 ring-cyan-500/15 md:static md:inset-auto md:z-auto md:h-9 md:w-60 md:overflow-hidden md:shadow-none dark:bg-[#0D0F12]"
              >
                <Search
                  size={15}
                  className="shrink-0 text-zinc-400"
                />

                <input
                  ref={searchRef}
                  value={query}
                  onChange={(event) =>
                    setQuery(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      window.dispatchEvent(
                        new CustomEvent("global-search", {
                          detail: { query },
                        })
                      );
                    }
                  }}
                  placeholder="Search..."
                  aria-label="Search"
                  className="min-w-0 flex-1 bg-transparent text-base font-medium text-zinc-800 outline-none placeholder:text-zinc-400 md:text-[13px] dark:text-zinc-100"
                />

                <kbd className="hidden rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-500 md:inline dark:border-white/10 dark:bg-white/5">
                  Esc
                </kbd>

                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                  className="shrink-0 text-zinc-400 md:hidden"
                >
                  <X size={16} />
                </button>
              </motion.div>
            ) : (
              <motion.button
                key="search-closed"
                type="button"
                aria-label="Search"
                onClick={() => setSearchOpen(true)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={iconBtn}
              >
                <Search size={17} />
              </motion.button>
            )}
          </AnimatePresence>
        )}

        {/* CREDITS */}

        {Number.isFinite(headerCredits) && (
          <button
            type="button"
            onClick={() => navigate("/billing")}
            title="View billing and credits"
            className={`${
              isKb ? "max-sm:hidden" : "hidden sm:inline-flex"
            } ${outlineBtn}`}
          >
            <Coins size={14} className="text-cyan-500" />

            <span>
              {headerCredits.toLocaleString("en-IN", {
                maximumFractionDigits: 3,
              })}
              <span
                className={
                  isKbDetail ? "max-[1799px]:hidden" : ""
                }
              >
                {" "}
                credits
              </span>
            </span>
          </button>
        )}

        {/* THEME */}

        <button
          type="button"
          onClick={onThemeToggle}
          aria-label="Toggle Theme"
          className="hidden h-9 w-9 items-center justify-center rounded-lg border border-black/10 bg-white text-zinc-500 transition hover:bg-zinc-50 hover:text-zinc-800 sm:flex dark:border-white/10 dark:bg-[#0D0F12] dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100"
        >
          {theme === "dark" ? (
            <Moon size={16} />
          ) : (
            <Sun size={16} />
          )}
        </button>

        {/* ASK Jeeva */}

        <button
          type="button"
          onClick={emit("ask-Jeeva-open")}
          aria-label="Ask Jeeva"
          title="Ask Jeeva"
          className={`relative hidden h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 sm:inline-flex dark:text-cyan-400 ${
            isKbDetail
              ? "max-[1799px]:w-9 max-[1799px]:justify-center max-[1799px]:!px-0"
              : ""
          }`}
        >
          <Sparkles size={14} />
          <span
            className={
              isKbDetail ? "max-[1799px]:sr-only" : ""
            }
          >
            Ask Jeeva
          </span>

          {cfg.askDot && (
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-cyan-400 ring-2 ring-white dark:ring-[#080a0d]" />
          )}
        </button>

        {/* TAKE THE TOUR */}

        {showTourPill && (
          <button
            type="button"
            onClick={startTour}
            className={`hidden h-9 items-center gap-2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-cyan-400/10 pl-3 pr-2 text-[13px] font-semibold text-cyan-600 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 dark:text-cyan-400 ${
              isKbDetail
                ? "min-[1800px]:inline-flex"
                : "xl:inline-flex"
            }`}
          >
            <Compass size={14} />

            <span>Take the tour</span>

            <span
              role="button"
              aria-label="Dismiss tour"
              onClick={dismissPill}
              className="ml-0.5 rounded-full p-0.5 text-cyan-500/70 transition hover:bg-cyan-400/20 hover:text-cyan-500"
            >
              <X size={12} />
            </span>
          </button>
        )}

        {/* HELP */}

        <button
          type="button"
          aria-label="Help"
          onClick={emit("open-help")}
          className={`${iconBtn} max-sm:hidden`}
        >
          <HelpCircle size={17} />
          <Dot />
        </button>

        {/* NOTIFICATIONS */}
        <NotificationBell className={iconBtn} />

        {/* PAGE-SPECIFIC ACTIONS */}

        <div
          className={`hidden items-center gap-2 ${
            isKbDetail ? "xl:flex" : "sm:flex"
          }`}
        >
          {renderAction()}
        </div>
      </div>

      </div>

      {/* POPOVERS */}

      <AnimatePresence>
        {tourOpen && cfg.tour && (
          <TourPopover
            name={cfg.tour}
            onLater={closeTour}
            onStart={startTour}
          />
        )}

        {nudgeOpen && (
          <NudgePopover
            onClose={closeNudge}
            onYes={() => {
              closeNudge();

              window.dispatchEvent(
                new CustomEvent("ask-Jeeva-open", {
                  detail: {
                    prompt: "Help me import a contact list",
                  },
                })
              );
            }}
          />
        )}
      </AnimatePresence>
    </motion.header>

    {/* MOBILE ACTION ROW (scrolls away with the page) */}
    {(cfg.action || Number.isFinite(headerCredits)) && (
      <div
        className={`flex items-center gap-2 border-b border-black/5 bg-white/60 px-3 py-2 ${
          isKbDetail ? "xl:hidden" : "sm:hidden"
        } dark:border-white/5 dark:bg-[#080a0d]/60 ${
          isKbDetail
            ? "flex-wrap [&>*]:shrink-0"
            : isKb
            ? "flex-nowrap"
            : "overflow-x-auto [&>*]:shrink-0"
        }`}
      >
        {/* Knowledge Base: page actions come first */}
        {isKb && renderAction(true)}

        {Number.isFinite(headerCredits) && (
          <button
            type="button"
            onClick={() => navigate("/billing")}
            className={`${outlineBtn} shrink-0 ${
              isKbDetail ? "sm:hidden" : ""
            }`}
          >
            <Coins size={14} className="text-cyan-500" />
            <span>
              {headerCredits.toLocaleString("en-IN", {
                maximumFractionDigits: 3,
              })}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={emit("ask-Jeeva-open")}
          aria-label="Ask Jeeva"
          className={`${outlineBtn} shrink-0 !border-cyan-400/30 !bg-cyan-400/10 !text-cyan-600 dark:!text-cyan-400 ${
            isKb ? "w-9 justify-center !px-0" : ""
          } ${isKbDetail ? "sm:hidden" : ""}`}
        >
          <Sparkles size={14} />
          <span className={isKb ? "sr-only" : ""}>Ask Jeeva</span>
        </button>

        {!isKb && renderAction(true)}
      </div>
    )}
    </>
  );
}