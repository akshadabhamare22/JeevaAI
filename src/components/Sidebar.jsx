


// import React, { useState, useRef, useEffect } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";

// import {
//   LayoutDashboard,
//   Bot,
//   BookOpen,
//   Grid3X3,
//   Megaphone,
//   PhoneCall,
//   Users,
//   Cable,
//   Settings,
//   CreditCard,
//   BarChart3,
//   Building2,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   LogOut,
//   UserRound,
//   MessageSquare,
//   ShieldCheck,
//   History,
//   Coins,
//   Brain,
//   X,
// } from "lucide-react";

// import ThemeToggle from "./ThemeToggle";

// import {
//   normalizeRole,
//   canAccessModule,
//   getRoleHome,
// } from "../utils/permissionModules";

// // ============================================================
// // ROLE-BASED NAVIGATION CONFIGURATION
// //
// // SUPERADMIN:
// // Platform-level modules.
// //
// // ADMIN:
// // Organization-level modules.
// //
// // USER:
// // Only modules permitted in permissionModules.js.
// //
// // IMPORTANT:
// // Every item's module must match ROLE_MODULES in
// // src/utils/permissionModules.js.
// //
// // A navigation item is displayed only when BOTH its module
// // permission and its optional role restriction are satisfied.
// // ============================================================

// const navigationGroups = [
//   // ----------------------------------------------------------
//   // PLATFORM
//   // ----------------------------------------------------------
//   {
//     title: "PLATFORM",
//     items: [
//       {
//         label: "Dashboard",
//         icon: LayoutDashboard,
//         module: "dashboard",
//         dashboard: true,
//       },
//       {
//         label: "Organizations",
//         icon: Building2,
//         path: "/superadmin/organizations",
//         module: "organizations",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Agents",
//         icon: Bot,
//         path: "/agents",
//         module: "agents",
//         roles: ["admin"],
//       },
//       {
//         label: "Knowledge Base",
//         icon: BookOpen,
//         path: "/knowledge-base",
//         module: "knowledge-base",
//         roles: ["admin"],
//       },
//     ],
//   },

//   // ----------------------------------------------------------
//   // SUPERADMIN PLATFORM MANAGEMENT
//   // ----------------------------------------------------------
//   {
//     title: "PLATFORM MANAGEMENT",
//     items: [
//       {
//         label: "Platform Users",
//         icon: Users,
//         path: "/superadmin/users",
//         module: "users",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Credits",
//         icon: Coins,
//         path: "/superadmin/credits",
//         module: "credits",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Transactions",
//         icon: CreditCard,
//         path: "/superadmin/transactions",
//         module: "transactions",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Platform Analytics",
//         icon: BarChart3,
//         path: "/superadmin/analytics",
//         module: "analytics",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Audit Logs",
//         icon: History,
//         path: "/superadmin/audit-logs",
//         module: "audit-logs",
//         roles: ["superadmin"],
//       },
//     ],
//   },

//   // ----------------------------------------------------------
//   // ADMIN CAMPAIGNS
//   // ----------------------------------------------------------
//   {
//     title: "CAMPAIGNS",
//     items: [
//       {
//         label: "Inbound",
//         icon: Grid3X3,
//         path: "/inbound",
//         module: "campaigns",
//         roles: ["admin"],
//       },
//       {
//         label: "Outbound",
//         icon: Megaphone,
//         path: "/outbound",
//         module: "campaigns",
//         roles: ["admin"],
//       },
//     ],
//   },

//   // ----------------------------------------------------------
//   // ADMIN MANAGEMENT
//   // ----------------------------------------------------------
//   {
//     title: "MANAGEMENT",
//     items: [
//       {
//         label: "All Calls History",
//         icon: PhoneCall,
//         path: "/calls",
//         module: "calls",
//         roles: ["admin"],
//       },
//       {
//         label: "Self Learning",
//         icon: Brain,
//         path: "/self-learning",
//         module: "self-learning",
//         roles: ["admin"],
//       },
//       {
//         label: "Contacts",
//         icon: Users,
//         path: "/contacts",
//         module: "contacts",
//         roles: ["admin"],
//       },
//       {
//         label: "Integrations",
//         icon: Cable,
//         path: "/integrations",
//         module: "integrations",
//         roles: ["admin"],
//       },
//     ],
//   },

//   // ----------------------------------------------------------
//   // ADMIN OPERATIONS
//   // ----------------------------------------------------------
//   {
//     title: "OPERATIONS",
//     items: [
//       {
//         label: "Phone Numbers",
//         icon: PhoneCall,
//         path: "/phone-numbers",
//         module: "phone-numbers",
//         roles: ["admin"],
//       },
//       {
//         label: "Billing",
//         icon: CreditCard,
//         path: "/billing",
//         module: "billing",
//         roles: ["admin"],
//       },
//     ],
//   },
// ];

// // ============================================================
// // HELPER FUNCTIONS
// // ============================================================

// // Generate initials for the logged-in user.
// function getInitials(name) {
//   if (!name || typeof name !== "string") return "AI";

//   const parts = name.trim().split(/\s+/).filter(Boolean);

//   if (parts.length === 0) return "AI";

//   if (parts.length === 1) {
//     return parts[0].substring(0, 2).toUpperCase();
//   }

//   return (
//     parts[0][0] + parts[parts.length - 1][0]
//   ).toUpperCase();
// }

// // Safely read JSON data from localStorage.
// function readStoredObject(key) {
//   try {
//     const raw = localStorage.getItem(key);
//     return raw ? JSON.parse(raw) : null;
//   } catch {
//     return null;
//   }
// }

// // ============================================================
// // GET AUTHENTICATED USER
// //
// // Reads the current user's information from existing auth
// // storage. Supports:
// // - JeevaAI_auth
// // - JeevaAI_user
// // - legacy user
// // ============================================================

// function getCurrentUser() {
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
//     auth.role ||
//       user.role ||
//       user.user_role ||
//       user.role_name
//   );

//   const name =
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

//   return {
//     ...user,
//     name,
//     role,
//     organization,
//   };
// }

// // ============================================================
// // ROLE DISPLAY LABEL
// // ============================================================

// function getRoleTitle(role) {
//   const titles = {
//     superadmin: "SUPERADMIN",
//     admin: "ADMIN",
//     user: "USER",
//   };

//   return titles[role] || "MEMBER";
// }

// // ============================================================
// // CURRENT USER HOOK
// //
// // Updates sidebar when authentication changes in this tab
// // or another browser tab.
// // ============================================================

// function useCurrentUser() {
//   const [user, setUser] = useState(() => getCurrentUser());

//   useEffect(() => {
//     const updateUser = () => {
//       setUser(getCurrentUser());
//     };

//     window.addEventListener("storage", updateUser);
//     window.addEventListener("auth-updated", updateUser);

//     return () => {
//       window.removeEventListener("storage", updateUser);
//       window.removeEventListener("auth-updated", updateUser);
//     };
//   }, []);

//   return user;
// }

// // ============================================================
// // SIDEBAR ITEM
// //
// // Includes active route indicator, hover animation,
// // click ripple animation and collapsed tooltip.
// // ============================================================

// function SidebarItem({ item, collapsed, index }) {
//   const Icon = item.icon;
//   const [ripple, setRipple] = useState(false);

//   const handleClick = () => {
//     setRipple(true);
//     setTimeout(() => setRipple(false), 600);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: -14 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{
//         delay: 0.06 + index * 0.035,
//         duration: 0.35,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//     >
//       <NavLink
//         to={item.path}
//         title={collapsed ? item.label : undefined}
//         onClick={handleClick}
//         className={({ isActive }) => `
//           group relative flex items-center gap-3
//           rounded-lg overflow-hidden
//           ${collapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5 lg:py-2"}
//           text-[13px] font-medium
//           transition-all duration-200
//           ${
//             isActive
//               ? "bg-gradient-to-r from-cyan-500/[0.14] to-cyan-500/[0.03] text-cyan-600 dark:from-cyan-400/[0.16] dark:to-cyan-400/[0.03] dark:text-cyan-400"
//               : "text-zinc-600 hover:bg-gradient-to-r hover:from-black/[0.05] hover:to-transparent hover:text-zinc-900 dark:text-zinc-400 dark:hover:from-white/[0.06] dark:hover:to-transparent dark:hover:text-zinc-100"
//           }
//         `}
//       >
//         {({ isActive }) => (
//           <>
//             {/* Active route indicator */}
//             <AnimatePresence>
//               {isActive && (
//                 <>
//                   <motion.span
//                     layoutId="sidebar-active-indicator"
//                     initial={{ opacity: 0, scaleY: 0 }}
//                     animate={{ opacity: 1, scaleY: 1 }}
//                     exit={{ opacity: 0, scaleY: 0 }}
//                     transition={{
//                       duration: 0.25,
//                       type: "spring",
//                       stiffness: 400,
//                     }}
//                     className="
//                       absolute left-0 top-1/2
//                       h-6 w-[3px]
//                       -translate-y-1/2
//                       rounded-r-full
//                       bg-cyan-500
//                       dark:bg-cyan-400
//                     "
//                   />

//                   <motion.span
//                     layoutId="sidebar-active-glow"
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="
//                       pointer-events-none absolute left-0 top-1/2
//                       h-6 w-6 -translate-y-1/2 -translate-x-2
//                       rounded-full bg-cyan-500/25 blur-md
//                       dark:bg-cyan-400/30
//                     "
//                   />
//                 </>
//               )}
//             </AnimatePresence>

//             {/* Click ripple effect */}
//             <AnimatePresence>
//               {ripple && (
//                 <motion.span
//                   initial={{ scale: 0, opacity: 0.6 }}
//                   animate={{ scale: 4, opacity: 0 }}
//                   exit={{ opacity: 0 }}
//                   transition={{
//                     duration: 0.6,
//                     ease: "easeOut",
//                   }}
//                   className="
//                     pointer-events-none absolute left-1/2 top-1/2
//                     h-8 w-8 -translate-x-1/2 -translate-y-1/2
//                     rounded-full bg-cyan-400/40
//                   "
//                 />
//               )}
//             </AnimatePresence>

//             {/* Navigation icon */}
//             <motion.div
//               whileHover={{
//                 scale: 1.2,
//                 rotate: isActive ? 0 : 6,
//               }}
//               whileTap={{ scale: 0.85 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 17,
//               }}
//               className="relative z-10 shrink-0"
//             >
//               {isActive ? (
//                 <motion.div
//                   animate={{ scale: [1, 1.08, 1] }}
//                   transition={{
//                     duration: 2.4,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   }}
//                 >
//                   <Icon size={17} strokeWidth={2.2} />
//                 </motion.div>
//               ) : (
//                 <Icon size={17} strokeWidth={1.8} />
//               )}
//             </motion.div>

//             {/* Navigation label */}
//             <AnimatePresence initial={false}>
//               {!collapsed && (
//                 <motion.span
//                   initial={{ opacity: 0, x: -8 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: -8 }}
//                   transition={{
//                     duration: 0.2,
//                     ease: "easeOut",
//                   }}
//                   className="truncate relative z-10"
//                 >
//                   {item.label}
//                 </motion.span>
//               )}
//             </AnimatePresence>
//           </>
//         )}
//       </NavLink>
//     </motion.div>
//   );
// }

// // ============================================================
// // PROFILE DROPDOWN ITEM
// // ============================================================

// function MenuItem({
//   icon: Icon,
//   label,
//   onClick,
//   danger = false,
//   delay = 0,
// }) {
//   return (
//     <motion.button
//       type="button"
//       initial={{ opacity: 0, x: -8 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ delay, duration: 0.2 }}
//       onClick={onClick}
//       whileHover={{ x: 5, scale: 1.02 }}
//       whileTap={{ scale: 0.97 }}
//       className={`
//         flex w-full items-center gap-3
//         rounded-lg px-3 py-2.5
//         text-left text-[13px] font-medium
//         transition-colors
//         ${
//           danger
//             ? "text-red-500 hover:bg-red-500/[0.08] dark:text-red-400 dark:hover:bg-red-500/[0.10]"
//             : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"
//         }
//       `}
//     >
//       <motion.div
//         whileHover={{ scale: 1.15, rotate: 4 }}
//         transition={{
//           type: "spring",
//           stiffness: 400,
//           damping: 17,
//         }}
//       >
//         <Icon size={16} className="shrink-0" />
//       </motion.div>

//       <span>{label}</span>
//     </motion.button>
//   );
// }

// // ============================================================
// // MAIN SIDEBAR COMPONENT
// //
// // Desktop (lg and up): fixed sidebar, collapsible.
// // Mobile / tablet: slide-in drawer controlled by the Layout
// // through `mobileOpen` and `onMobileClose`.
// // ============================================================

// export default function Sidebar({
//   collapsed = false,
//   onToggle,
//   theme,
//   onThemeToggle,
//   mobileOpen = false,
//   onMobileClose,
// }) {
//   const navigate = useNavigate();

//   const [menuOpen, setMenuOpen] = useState(false);
//   const menuRef = useRef(null);

//   const user = useCurrentUser();

//   // ----------------------------------------------------------
//   // CURRENT USER DETAILS
//   // ----------------------------------------------------------

//   const userInitials = getInitials(user?.name);
//   const userName = user?.name || "Guest User";
//   const userRole = getRoleTitle(user?.role);
//   const userOrg = user?.organization || "JeevaAI";

//   const displayName =
//     userName.length > 16
//       ? userName.substring(0, 14) + "..."
//       : userName;

//   // ----------------------------------------------------------
//   // ROLE-BASED NAVIGATION
//   //
//   // Module permissions come from permissionModules.js.
//   // Backend RBAC remains the final authority for API access.
//   // ----------------------------------------------------------

//   const roleHome = getRoleHome(user?.role);

//   const visibleNavigationGroups = navigationGroups
//     .map((group) => ({
//       ...group,
//       items: group.items
//         .filter((item) => {
//           const moduleAllowed = canAccessModule(
//             user?.role,
//             item.module
//           );

//           const roleAllowed =
//             !item.roles || item.roles.includes(user?.role);

//           return moduleAllowed && roleAllowed;
//         })
//         .map((item) => ({
//           ...item,
//           path: item.dashboard ? roleHome : item.path,
//         })),
//     }))
//     .filter((group) => group.items.length > 0);

//   // ----------------------------------------------------------
//   // CLOSE PROFILE MENU WHEN CLICKING OUTSIDE
//   // ----------------------------------------------------------

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         menuRef.current &&
//         !menuRef.current.contains(event.target)
//       ) {
//         setMenuOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleClickOutside
//       );
//     };
//   }, []);

//   // ----------------------------------------------------------
//   // CLOSE PROFILE MENU WITH ESCAPE KEY
//   // ----------------------------------------------------------

//   useEffect(() => {
//     const handleKey = (event) => {
//       if (event.key === "Escape") {
//         setMenuOpen(false);
//       }
//     };

//     document.addEventListener("keydown", handleKey);

//     return () => {
//       document.removeEventListener("keydown", handleKey);
//     };
//   }, []);

//   // ----------------------------------------------------------
//   // LOGOUT
//   //
//   // Clears the authentication values used by this project.
//   // ----------------------------------------------------------

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("JeevaAI_user");
//     localStorage.removeItem("JeevaAI_auth");
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("refresh_token");

//     window.dispatchEvent(new Event("auth-updated"));

//     setMenuOpen(false);

//     navigate("/login", { replace: true });
//   };

//   // ----------------------------------------------------------
//   // PROFILE MENU NAVIGATION
//   // ----------------------------------------------------------

//   const handleNavigate = (path) => {
//     setMenuOpen(false);
//     navigate(path);
//   };

//   // ==========================================================
//   // RENDER
//   // ==========================================================

//   return (
//     <motion.aside
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{
//         duration: 0.4,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className={`
//         fixed inset-y-0 left-0 z-50 flex flex-col
//         w-[260px] max-w-[85vw]
//         border-r border-black/[0.08]
//         bg-white
//         dark:border-white/[0.06]
//         dark:bg-[#0a0b0e]
//         transition-[width,translate] duration-300 ease-out
//         ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
//         lg:translate-x-0
//         ${collapsed ? "lg:w-[72px]" : "lg:w-[260px]"}
//       `}
//     >
//       {/* =====================================================
//           CUSTOM SCROLLBAR
//       ====================================================== */}

//       <style>{`
//         .sidebar-scrollbar::-webkit-scrollbar {
//           width: 6px;
//           height: 6px;
//         }

//         .sidebar-scrollbar::-webkit-scrollbar-track {
//           background: transparent;
//         }

//         .sidebar-scrollbar::-webkit-scrollbar-thumb {
//           background: rgba(120,120,130,0.35);
//           border-radius: 9999px;
//         }

//         .sidebar-scrollbar {
//           scrollbar-width: thin;
//         }
//       `}</style>

//       {/* =====================================================
//           BRAND HEADER
//       ====================================================== */}

//       <motion.div
//         layout
//         className={`
//           flex h-[68px] shrink-0 items-center
//           border-b border-black/[0.06]
//           dark:border-white/[0.06]
//           ${collapsed ? "justify-center px-2" : "px-5"}
//         `}
//       >
//         <motion.div
//           layout
//           className={`flex min-w-0 items-center ${
//             collapsed ? "justify-center" : "gap-2.5"
//           }`}
//         >
//           {/* Brand logo */}
//           <motion.div
//             whileHover={{ scale: 1.1, rotate: 6 }}
//             whileTap={{ scale: 0.95 }}
//             transition={{
//               type: "spring",
//               stiffness: 400,
//               damping: 17,
//             }}
//             className="
//               relative flex h-9 w-9 shrink-0
//               items-center justify-center
//               overflow-hidden rounded-full
//               border border-orange-400/30
//               bg-zinc-100 dark:bg-[#17181c]
//             "
//           >
//             <img
//               src="/logo.svg"
//               alt="JEEVA"
//               className="h-full w-full object-cover"
//               onError={(event) => {
//                 event.currentTarget.style.display = "none";

//                 if (event.currentTarget.nextElementSibling) {
//                   event.currentTarget.nextElementSibling.style.display =
//                     "flex";
//                 }
//               }}
//             />

//             <span className="hidden h-full w-full items-center justify-center text-sm font-bold text-orange-400">
//               AG
//             </span>

//             <motion.span
//               animate={{
//                 opacity: [0.6, 0, 0.6],
//                 scale: [1, 1.4, 1],
//               }}
//               transition={{
//                 duration: 3,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               className="
//                 pointer-events-none absolute inset-0
//                 rounded-full border border-orange-400/50
//               "
//             />
//           </motion.div>

//           {/* Brand name */}
//           <AnimatePresence initial={false}>
//             {!collapsed && (
//               <motion.div
//                 initial={{ opacity: 0, width: 0, x: -8 }}
//                 animate={{ opacity: 1, width: "auto", x: 0 }}
//                 exit={{ opacity: 0, width: 0, x: -8 }}
//                 transition={{ duration: 0.25 }}
//                 className="min-w-0 flex-1 overflow-hidden"
//               >
//                 <h2 className="truncate text-[15px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
//                   JEEVA
//                 </h2>

//                 <p className="mt-0.5 truncate text-[10px] font-semibold tracking-[0.1em] text-zinc-500"></p>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </motion.div>

//         {/* Collapse sidebar button (desktop only) */}
//         {!collapsed && (
//           <motion.button
//             type="button"
//             onClick={onToggle}
//             aria-label="Collapse sidebar"
//             whileHover={{ scale: 1.12, x: -3 }}
//             whileTap={{ scale: 0.9 }}
//             transition={{
//               type: "spring",
//               stiffness: 400,
//               damping: 17,
//             }}
//             className="
//               ml-auto hidden h-7 w-7 shrink-0
//               items-center justify-center rounded-md
//               text-zinc-400 hover:bg-black/[0.05]
//               hover:text-zinc-700
//               dark:text-zinc-500 dark:hover:bg-white/[0.06]
//               dark:hover:text-zinc-300
//               lg:flex
//             "
//           >
//             <motion.div
//               whileHover={{ rotate: -8 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 15,
//               }}
//             >
//               <ChevronLeft size={15} />
//             </motion.div>
//           </motion.button>
//         )}

//         {/* Close drawer button (mobile / tablet only) */}
//         <button
//           type="button"
//           onClick={onMobileClose}
//           aria-label="Close menu"
//           className="
//             ml-auto flex h-9 w-9 shrink-0
//             items-center justify-center rounded-md
//             text-zinc-500 hover:bg-black/[0.05]
//             dark:text-zinc-400 dark:hover:bg-white/[0.06]
//             lg:hidden
//           "
//         >
//           <X size={18} />
//         </button>
//       </motion.div>

//       {/* =====================================================
//           EXPAND SIDEBAR BUTTON (desktop only)
//       ====================================================== */}

//       {collapsed && (
//         <motion.button
//           type="button"
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           onClick={onToggle}
//           aria-label="Expand sidebar"
//           whileHover={{ scale: 1.15, x: 3 }}
//           whileTap={{ scale: 0.9 }}
//           transition={{
//             type: "spring",
//             stiffness: 400,
//             damping: 17,
//           }}
//           className="
//             mx-auto mt-3 flex h-7 w-7
//             items-center justify-center rounded-md
//             text-zinc-400 hover:bg-black/[0.05]
//             hover:text-zinc-700
//             dark:text-zinc-500 dark:hover:bg-white/[0.06]
//             dark:hover:text-zinc-300
//           "
//         >
//           <motion.div
//             whileHover={{ rotate: 8 }}
//             transition={{
//               type: "spring",
//               stiffness: 400,
//               damping: 15,
//             }}
//           >
//             <ChevronRight size={15} />
//           </motion.div>
//         </motion.button>
//       )}

//       {/* =====================================================
//           ROLE-BASED NAVIGATION
//       ====================================================== */}

//       <nav className="sidebar-scrollbar flex-1 overflow-y-auto px-3 py-4">
//         <div className="space-y-5">
//           {visibleNavigationGroups.map((group, groupIndex) => (
//             <motion.div
//               key={group.title}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{
//                 delay: 0.1 + groupIndex * 0.07,
//                 duration: 0.35,
//                 ease: [0.22, 1, 0.36, 1],
//               }}
//             >
//               {/* Group heading */}
//               {!collapsed && (
//                 <motion.div
//                   initial={{ opacity: 0, x: -6 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{
//                     delay: 0.15 + groupIndex * 0.07,
//                   }}
//                   className="
//                     mb-1.5 px-3 text-[10px] font-semibold
//                     tracking-[0.1em] text-zinc-400
//                     dark:text-zinc-500
//                   "
//                 >
//                   {group.title}
//                 </motion.div>
//               )}

//               {/* Divider for collapsed navigation */}
//               {collapsed && (
//                 <motion.div
//                   initial={{ scaleX: 0 }}
//                   animate={{ scaleX: 1 }}
//                   transition={{
//                     delay: 0.15 + groupIndex * 0.07,
//                     duration: 0.3,
//                   }}
//                   className="
//                     mx-2 mb-2 h-px
//                     bg-black/[0.06] dark:bg-white/[0.06]
//                   "
//                 />
//               )}

//               {/* Navigation items */}
//               <div className="space-y-0.5">
//                 {group.items.map((item, itemIndex) => (
//                   <SidebarItem
//                     key={item.path}
//                     item={item}
//                     collapsed={collapsed}
//                     index={groupIndex * 3 + itemIndex}
//                   />
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </nav>

//       {/* =====================================================
//           USER PROFILE SECTION
//       ====================================================== */}

//       <motion.div
//         ref={menuRef}
//         layout
//         className="
//           relative shrink-0 border-t
//           border-black/[0.06] p-2.5
//           dark:border-white/[0.06]
//         "
//       >
//         {/* Profile button */}
//         <motion.button
//           type="button"
//           onClick={() => setMenuOpen((prev) => !prev)}
//           whileHover={{ scale: 1.01 }}
//           whileTap={{ scale: 0.98 }}
//           className={`
//             flex w-full items-center gap-2.5
//             rounded-lg p-2 text-left
//             hover:bg-black/[0.04]
//             dark:hover:bg-white/[0.04]
//             ${collapsed ? "justify-center" : ""}
//           `}
//         >
//           {/* User initials */}
//           <motion.div
//             whileHover={{ scale: 1.1, rotate: 5 }}
//             animate={
//               menuOpen
//                 ? { scale: [1, 1.08, 1] }
//                 : { scale: 1 }
//             }
//             transition={
//               menuOpen
//                 ? {
//                     duration: 1.2,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   }
//                 : {
//                     type: "spring",
//                     stiffness: 400,
//                     damping: 17,
//                   }
//             }
//             className="
//               flex h-8 w-8 shrink-0 items-center justify-center
//               rounded-full bg-cyan-400
//               text-[11px] font-bold text-[#071318]
//             "
//           >
//             {userInitials}
//           </motion.div>

//           {/* User information */}
//           {!collapsed && (
//             <>
//               <div className="min-w-0 flex-1">
//                 <div className="flex items-center gap-1.5">
//                   <p className="truncate text-[12px] font-semibold text-zinc-900 dark:text-zinc-100">
//                     {displayName}
//                   </p>

//                   <span className="shrink-0 rounded bg-black/[0.06] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-400">
//                     {userRole}
//                   </span>
//                 </div>

//                 <p className="mt-0.5 truncate text-[10px] text-zinc-500">
//                   {userOrg}
//                 </p>
//               </div>

//               {/* Dropdown arrow */}
//               <motion.div
//                 animate={{ rotate: menuOpen ? 180 : 0 }}
//                 transition={{
//                   type: "spring",
//                   stiffness: 400,
//                   damping: 20,
//                 }}
//               >
//                 <ChevronDown
//                   size={14}
//                   className="shrink-0 text-zinc-400"
//                 />
//               </motion.div>
//             </>
//           )}
//         </motion.button>

//         {/* ===================================================
//             PROFILE DROPDOWN
//         ==================================================== */}

//         <AnimatePresence>
//           {menuOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: 12, scale: 0.94 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: 12, scale: 0.94 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 28,
//               }}
//               className={`
//                 absolute bottom-full z-50 mb-2
//                 w-[240px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl
//                 border border-black/[0.08]
//                 bg-white p-1.5
//                 shadow-[0_8px_30px_rgba(0,0,0,0.12)]
//                 dark:border-white/[0.08]
//                 dark:bg-[#15161a]
//                 dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)]
//                 ${collapsed ? "left-2" : "left-0"}
//               `}
//             >
//               {/* Organization information */}
//               <motion.div
//                 initial={{ opacity: 0, x: -8 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: 0.05 }}
//                 className="flex items-center gap-2.5 rounded-lg px-3 py-2.5"
//               >
//                 <div
//                   className="
//                     flex h-8 w-8 shrink-0 items-center justify-center
//                     rounded-lg border border-cyan-500/30
//                     bg-cyan-500/[0.08]
//                   "
//                 >
//                   <ShieldCheck
//                     size={17}
//                     className="text-cyan-500 dark:text-cyan-400"
//                   />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="truncate text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">
//                     {userOrg}
//                   </p>

//                   <p className="text-[10px] text-zinc-500">
//                     {userRole}
//                   </p>
//                 </div>
//               </motion.div>

//               <div className="my-1 h-px bg-black/[0.06] dark:bg-white/[0.06]" />

//               {/* Profile */}
//               <MenuItem
//                 icon={UserRound}
//                 label="Profile"
//                 onClick={() => handleNavigate("/settings")}
//                 delay={0.08}
//               />

//               {/* Settings */}
//               <MenuItem
//                 icon={Settings}
//                 label="Settings"
//                 onClick={() => handleNavigate("/settings")}
//                 delay={0.12}
//               />

//               {/* Feedback */}
//               <MenuItem
//                 icon={MessageSquare}
//                 label="Feedback"
//                 onClick={() => handleNavigate("/feedback")}
//                 delay={0.16}
//               />

//               {/* Theme selector */}
//               <div
//                 className="
//                   my-1 flex items-center justify-between rounded-lg
//                   px-3 py-2 text-[13px] font-medium
//                   text-zinc-700 dark:text-zinc-300
//                 "
//               >
//                 <span>Theme</span>

//                 <ThemeToggle
//                   theme={theme}
//                   onToggle={onThemeToggle}
//                 />
//               </div>

//               <div className="my-1 h-px bg-black/[0.06] dark:bg-white/[0.06]" />

//               {/* Logout */}
//               <MenuItem
//                 icon={LogOut}
//                 label="Log out"
//                 onClick={handleLogout}
//                 danger
//                 delay={0.2}
//               />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.div>
//     </motion.aside>
//   );
// }

// import React, { useState, useRef, useEffect } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";

// import {
//   LayoutDashboard,
//   Bot,
//   BookOpen,
//   Grid3X3,
//   Megaphone,
//   PhoneCall,
//   Users,
//   Cable,
//   Settings,
//   CreditCard,
//   BarChart3,
//   Building2,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   LogOut,
//   UserRound,
//   MessageSquare,
//   MessageCircle,
//   ShieldCheck,
//   History,
//   Coins,
//   Brain,
//   X,
// } from "lucide-react";

// import ThemeToggle from "./ThemeToggle";

// // Same artwork the website navbar uses (src/assets)
// import LOGO_DROP from "../assets/water-drop.png";
// import LOGO_TREE from "../assets/JeevaTree.png";

// import {
//   normalizeRole,
//   canAccessModule,
//   getRoleHome,
// } from "../utils/permissionModules";

// // ============================================================
// // ROLE-BASED NAVIGATION CONFIGURATION
// //
// // SUPERADMIN:
// // Platform-level modules.
// //
// // ADMIN:
// // Organization-level modules.
// //
// // USER:
// // Only modules permitted in permissionModules.js.
// //
// // IMPORTANT:
// // Every item's module must match ROLE_MODULES in
// // src/utils/permissionModules.js.
// //
// // A navigation item is displayed only when BOTH its module
// // permission and its optional role restriction are satisfied.
// // ============================================================

// const navigationGroups = [
//   // ----------------------------------------------------------
//   // PLATFORM
//   // ----------------------------------------------------------
//   {
//     title: "PLATFORM",
//     items: [
//       {
//         label: "Dashboard",
//         icon: LayoutDashboard,
//         module: "dashboard",
//         dashboard: true,
//       },
//       {
//         label: "Organizations",
//         icon: Building2,
//         path: "/superadmin/organizations",
//         module: "organizations",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Agents",
//         icon: Bot,
//         path: "/agents",
//         module: "agents",
//         roles: ["admin"],
//       },
//       {
//         label: "Knowledge Base",
//         icon: BookOpen,
//         path: "/knowledge-base",
//         module: "knowledge-base",
//         roles: ["admin"],
//       },
//     ],
//   },

//   // ----------------------------------------------------------
//   // SUPERADMIN PLATFORM MANAGEMENT
//   // ----------------------------------------------------------
//   {
//     title: "PLATFORM MANAGEMENT",
//     items: [
//       {
//         label: "Platform Users",
//         icon: Users,
//         path: "/superadmin/users",
//         module: "users",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Credits",
//         icon: Coins,
//         path: "/superadmin/credits",
//         module: "credits",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Transactions",
//         icon: CreditCard,
//         path: "/superadmin/transactions",
//         module: "transactions",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Platform Analytics",
//         icon: BarChart3,
//         path: "/superadmin/analytics",
//         module: "analytics",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Audit Logs",
//         icon: History,
//         path: "/superadmin/audit-logs",
//         module: "audit-logs",
//         roles: ["superadmin"],
//       },
//     ],
//   },

//   // ----------------------------------------------------------
//   // ADMIN CAMPAIGNS
//   // ----------------------------------------------------------
//   {
//     title: "CAMPAIGNS",
//     items: [
//       {
//         label: "Inbound",
//         icon: Grid3X3,
//         path: "/inbound",
//         module: "campaigns",
//         roles: ["admin"],
//       },
//       {
//         label: "Outbound",
//         icon: Megaphone,
//         path: "/outbound",
//         module: "campaigns",
//         roles: ["admin"],
//       },
//     ],
//   },

//   // ----------------------------------------------------------
//   // ADMIN MANAGEMENT
//   // ----------------------------------------------------------
//   {
//     title: "MANAGEMENT",
//     items: [
//       {
//         label: "All Calls History",
//         icon: PhoneCall,
//         path: "/calls",
//         module: "calls",
//         roles: ["admin"],
//       },
//       {
//         label: "Self Learning",
//         icon: Brain,
//         path: "/self-learning",
//         module: "self-learning",
//         roles: ["admin"],
//       },
//       {
//         label: "Contacts",
//         icon: Users,
//         path: "/contacts",
//         module: "contacts",
//         roles: ["admin"],
//       },
//       {
//         label: "Integrations",
//         icon: Cable,
//         path: "/integrations",
//         module: "integrations",
//         roles: ["admin"],
//       },
//       { label: "WhatsApp", icon: MessageCircle, path: "/whatsapp", module: "integrations", roles: ["admin"] },
//     ],
//   },

//   // ----------------------------------------------------------
//   // ADMIN OPERATIONS
//   // ----------------------------------------------------------
//   {
//     title: "OPERATIONS",
//     items: [
//       {
//         label: "Phone Numbers",
//         icon: PhoneCall,
//         path: "/phone-numbers",
//         module: "phone-numbers",
//         roles: ["admin"],
//       },
//       {
//         label: "Billing",
//         icon: CreditCard,
//         path: "/billing",
//         module: "billing",
//         roles: ["admin"],
//       },
//     ],
//   },
// ];

// // ============================================================
// // HELPER FUNCTIONS
// // ============================================================

// // Generate initials for the logged-in user.
// function getInitials(name) {
//   if (!name || typeof name !== "string") return "AI";

//   const parts = name.trim().split(/\s+/).filter(Boolean);

//   if (parts.length === 0) return "AI";

//   if (parts.length === 1) {
//     return parts[0].substring(0, 2).toUpperCase();
//   }

//   return (
//     parts[0][0] + parts[parts.length - 1][0]
//   ).toUpperCase();
// }

// // Safely read JSON data from localStorage.
// function readStoredObject(key) {
//   try {
//     const raw = localStorage.getItem(key);
//     return raw ? JSON.parse(raw) : null;
//   } catch {
//     return null;
//   }
// }

// // ============================================================
// // GET AUTHENTICATED USER
// //
// // Reads the current user's information from existing auth
// // storage. Supports:
// // - JeevaAI_auth
// // - JeevaAI_user
// // - legacy user
// // ============================================================

// function getCurrentUser() {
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
//     auth.role ||
//       user.role ||
//       user.user_role ||
//       user.role_name
//   );

//   const name =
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

//   return {
//     ...user,
//     name,
//     role,
//     organization,
//   };
// }

// // ============================================================
// // ROLE DISPLAY LABEL
// // ============================================================

// function getRoleTitle(role) {
//   const titles = {
//     superadmin: "SUPERADMIN",
//     admin: "ADMIN",
//     user: "USER",
//   };

//   return titles[role] || "MEMBER";
// }

// // ============================================================
// // CURRENT USER HOOK
// //
// // Updates sidebar when authentication changes in this tab
// // or another browser tab.
// // ============================================================

// function useCurrentUser() {
//   const [user, setUser] = useState(() => getCurrentUser());

//   useEffect(() => {
//     const updateUser = () => {
//       setUser(getCurrentUser());
//     };

//     window.addEventListener("storage", updateUser);
//     window.addEventListener("auth-updated", updateUser);

//     return () => {
//       window.removeEventListener("storage", updateUser);
//       window.removeEventListener("auth-updated", updateUser);
//     };
//   }, []);

//   return user;
// }

// // ============================================================
// // SIDEBAR ITEM
// //
// // Includes active route indicator, hover animation,
// // click ripple animation and collapsed tooltip.
// // ============================================================

// function SidebarItem({ item, collapsed, index }) {
//   const Icon = item.icon;
//   const [ripple, setRipple] = useState(false);

//   const handleClick = () => {
//     setRipple(true);
//     setTimeout(() => setRipple(false), 600);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: -14 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{
//         delay: 0.06 + index * 0.035,
//         duration: 0.35,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//     >
//       <NavLink
//         to={item.path}
//         title={collapsed ? item.label : undefined}
//         onClick={handleClick}
//         className={({ isActive }) => `
//           group relative flex items-center gap-3
//           rounded-lg overflow-hidden
//           ${collapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5 lg:py-2"}
//           text-[13px] font-medium
//           transition-all duration-200
//           ${
//             isActive
//               ? "bg-gradient-to-r from-cyan-500/[0.14] to-cyan-500/[0.03] text-cyan-600 dark:from-cyan-400/[0.16] dark:to-cyan-400/[0.03] dark:text-cyan-400"
//               : "text-zinc-600 hover:bg-gradient-to-r hover:from-black/[0.05] hover:to-transparent hover:text-zinc-900 dark:text-zinc-400 dark:hover:from-white/[0.06] dark:hover:to-transparent dark:hover:text-zinc-100"
//           }
//         `}
//       >
//         {({ isActive }) => (
//           <>
//             {/* Active route indicator */}
//             <AnimatePresence>
//               {isActive && (
//                 <>
//                   <motion.span
//                     layoutId="sidebar-active-indicator"
//                     initial={{ opacity: 0, scaleY: 0 }}
//                     animate={{ opacity: 1, scaleY: 1 }}
//                     exit={{ opacity: 0, scaleY: 0 }}
//                     transition={{
//                       duration: 0.25,
//                       type: "spring",
//                       stiffness: 400,
//                     }}
//                     className="
//                       absolute left-0 top-1/2
//                       h-6 w-[3px]
//                       -translate-y-1/2
//                       rounded-r-full
//                       bg-cyan-500
//                       dark:bg-cyan-400
//                     "
//                   />

//                   <motion.span
//                     layoutId="sidebar-active-glow"
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="
//                       pointer-events-none absolute left-0 top-1/2
//                       h-6 w-6 -translate-y-1/2 -translate-x-2
//                       rounded-full bg-cyan-500/25 blur-md
//                       dark:bg-cyan-400/30
//                     "
//                   />
//                 </>
//               )}
//             </AnimatePresence>

//             {/* Click ripple effect */}
//             <AnimatePresence>
//               {ripple && (
//                 <motion.span
//                   initial={{ scale: 0, opacity: 0.6 }}
//                   animate={{ scale: 4, opacity: 0 }}
//                   exit={{ opacity: 0 }}
//                   transition={{
//                     duration: 0.6,
//                     ease: "easeOut",
//                   }}
//                   className="
//                     pointer-events-none absolute left-1/2 top-1/2
//                     h-8 w-8 -translate-x-1/2 -translate-y-1/2
//                     rounded-full bg-cyan-400/40
//                   "
//                 />
//               )}
//             </AnimatePresence>

//             {/* Navigation icon */}
//             <motion.div
//               whileHover={{
//                 scale: 1.2,
//                 rotate: isActive ? 0 : 6,
//               }}
//               whileTap={{ scale: 0.85 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 17,
//               }}
//               className="relative z-10 shrink-0"
//             >
//               {isActive ? (
//                 <motion.div
//                   animate={{ scale: [1, 1.08, 1] }}
//                   transition={{
//                     duration: 2.4,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   }}
//                 >
//                   <Icon size={17} strokeWidth={2.2} />
//                 </motion.div>
//               ) : (
//                 <Icon size={17} strokeWidth={1.8} />
//               )}
//             </motion.div>

//             {/* Navigation label */}
//             <AnimatePresence initial={false}>
//               {!collapsed && (
//                 <motion.span
//                   initial={{ opacity: 0, x: -8 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: -8 }}
//                   transition={{
//                     duration: 0.2,
//                     ease: "easeOut",
//                   }}
//                   className="truncate relative z-10"
//                 >
//                   {item.label}
//                 </motion.span>
//               )}
//             </AnimatePresence>
//           </>
//         )}
//       </NavLink>
//     </motion.div>
//   );
// }

// // ============================================================
// // PROFILE DROPDOWN ITEM
// // ============================================================

// function MenuItem({
//   icon: Icon,
//   label,
//   onClick,
//   danger = false,
//   delay = 0,
// }) {
//   return (
//     <motion.button
//       type="button"
//       initial={{ opacity: 0, x: -8 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ delay, duration: 0.2 }}
//       onClick={onClick}
//       whileHover={{ x: 5, scale: 1.02 }}
//       whileTap={{ scale: 0.97 }}
//       className={`
//         flex w-full items-center gap-3
//         rounded-lg px-3 py-2.5
//         text-left text-[13px] font-medium
//         transition-colors
//         ${
//           danger
//             ? "text-red-500 hover:bg-red-500/[0.08] dark:text-red-400 dark:hover:bg-red-500/[0.10]"
//             : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"
//         }
//       `}
//     >
//       <motion.div
//         whileHover={{ scale: 1.15, rotate: 4 }}
//         transition={{
//           type: "spring",
//           stiffness: 400,
//           damping: 17,
//         }}
//       >
//         <Icon size={16} className="shrink-0" />
//       </motion.div>

//       <span>{label}</span>
//     </motion.button>
//   );
// }

// // ============================================================
// // SIDEBAR LOGO
// //
// // Water drop at rest. On hover / focus, or while a demo call
// // is live, it swirls into the water tree (same behaviour as
// // the website navbar logo).
// // ============================================================

// function SidebarLogo({ tree }) {
//   return (
//     <span
//       className="relative block h-10 w-10 shrink-0"
//       style={{ filter: "drop-shadow(0 0 8px rgba(0, 229, 255, 0.35))" }}
//       aria-hidden="true"
//     >
//       {/* Swirling water ring while it morphs */}
//       <motion.span
//         key={tree ? "to-tree" : "to-drop"}
//         initial={{
//           opacity: 0,
//           rotate: 0,
//           scale: tree ? 0.6 : 1.25,
//         }}
//         animate={{
//           opacity: [0, 1, 0],
//           rotate: tree ? 360 : -360,
//           scale: tree ? 1.25 : 0.6,
//         }}
//         transition={{ duration: 1.1, ease: "easeOut" }}
//         className="pointer-events-none absolute -inset-[3px] rounded-full"
//         style={{
//           background:
//             "conic-gradient(from 0deg, rgba(0,229,255,0) 0deg, rgba(0,229,255,0.6) 80deg, rgba(0,229,255,0) 180deg, rgba(120,200,255,0.5) 260deg, rgba(0,229,255,0) 360deg)",
//           WebkitMask:
//             "radial-gradient(circle, transparent 58%, #000 62%, #000 76%, transparent 80%)",
//           mask: "radial-gradient(circle, transparent 58%, #000 62%, #000 76%, transparent 80%)",
//         }}
//       />

//       {/* Water drop (rest) */}
//       <motion.span
//         className="absolute inset-0 block"
//         initial={false}
//         animate={
//           tree
//             ? { opacity: 0, rotate: 540, scale: 0.2, filter: "blur(6px)" }
//             : { opacity: 1, rotate: 0, scale: 1, filter: "blur(0px)" }
//         }
//         transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
//       >
//         <motion.img
//           src={LOGO_DROP}
//           alt=""
//           draggable={false}
//           className="block h-full w-full select-none object-contain"
//           animate={{ y: [0, -1.5, 0], scale: [1, 1.03, 1] }}
//           transition={{
//             duration: 4.5,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />
//       </motion.span>

//       {/* Water tree (hover / live call) */}
//       <motion.span
//         className="absolute inset-0 block"
//         initial={false}
//         animate={
//           tree
//             ? { opacity: 1, rotate: 0, scale: 1.12, filter: "blur(0px)" }
//             : { opacity: 0, rotate: -200, scale: 0.25, filter: "blur(6px)" }
//         }
//         transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
//       >
//         <motion.img
//           src={LOGO_TREE}
//           alt=""
//           draggable={false}
//           className="block h-full w-full select-none object-contain"
//           style={{ transformOrigin: "50% 90%" }}
//           animate={{ rotate: [-1.5, 1.5, -1.5] }}
//           transition={{
//             duration: 5,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />
//       </motion.span>
//     </span>
//   );
// }

// // ============================================================
// // MAIN SIDEBAR COMPONENT
// //
// // Desktop (lg and up): fixed sidebar, collapsible.
// // Mobile / tablet: slide-in drawer controlled by the Layout
// // through `mobileOpen` and `onMobileClose`.
// // ============================================================

// export default function Sidebar({
//   collapsed = false,
//   onToggle,
//   theme,
//   onThemeToggle,
//   mobileOpen = false,
//   onMobileClose,
// }) {
//   const navigate = useNavigate();

//   const [menuOpen, setMenuOpen] = useState(false);
//   const menuRef = useRef(null);

//   // Logo: drop at rest -> tree on hover / focus / live call
//   const [logoHover, setLogoHover] = useState(false);
//   const [callLive, setCallLive] = useState(false);

//   useEffect(() => {
//     const onCallState = (event) =>
//       setCallLive(!!(event.detail && event.detail.live));

//     window.addEventListener("jeeva-call-state", onCallState);

//     return () => {
//       window.removeEventListener("jeeva-call-state", onCallState);
//     };
//   }, []);

//   const user = useCurrentUser();

//   // ----------------------------------------------------------
//   // CURRENT USER DETAILS
//   // ----------------------------------------------------------

//   const userInitials = getInitials(user?.name);
//   const userName = user?.name || "Guest User";
//   const userRole = getRoleTitle(user?.role);
//   const userOrg = user?.organization || "JeevaAI";

//   const displayName =
//     userName.length > 16
//       ? userName.substring(0, 14) + "..."
//       : userName;

//   // ----------------------------------------------------------
//   // ROLE-BASED NAVIGATION
//   //
//   // Module permissions come from permissionModules.js.
//   // Backend RBAC remains the final authority for API access.
//   // ----------------------------------------------------------

//   const roleHome = getRoleHome(user?.role);

//   const visibleNavigationGroups = navigationGroups
//     .map((group) => ({
//       ...group,
//       items: group.items
//         .filter((item) => {
//           const moduleAllowed = canAccessModule(
//             user?.role,
//             item.module
//           );

//           const roleAllowed =
//             !item.roles || item.roles.includes(user?.role);

//           return moduleAllowed && roleAllowed;
//         })
//         .map((item) => ({
//           ...item,
//           path: item.dashboard ? roleHome : item.path,
//         })),
//     }))
//     .filter((group) => group.items.length > 0);

//   // ----------------------------------------------------------
//   // CLOSE PROFILE MENU WHEN CLICKING OUTSIDE
//   // ----------------------------------------------------------

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         menuRef.current &&
//         !menuRef.current.contains(event.target)
//       ) {
//         setMenuOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleClickOutside
//       );
//     };
//   }, []);

//   // ----------------------------------------------------------
//   // CLOSE PROFILE MENU WITH ESCAPE KEY
//   // ----------------------------------------------------------

//   useEffect(() => {
//     const handleKey = (event) => {
//       if (event.key === "Escape") {
//         setMenuOpen(false);
//       }
//     };

//     document.addEventListener("keydown", handleKey);

//     return () => {
//       document.removeEventListener("keydown", handleKey);
//     };
//   }, []);

//   // ----------------------------------------------------------
//   // LOGOUT
//   //
//   // Clears the authentication values used by this project.
//   // ----------------------------------------------------------

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("JeevaAI_user");
//     localStorage.removeItem("JeevaAI_auth");
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("refresh_token");

//     window.dispatchEvent(new Event("auth-updated"));

//     setMenuOpen(false);

//     navigate("/login", { replace: true });
//   };

//   // ----------------------------------------------------------
//   // PROFILE MENU NAVIGATION
//   // ----------------------------------------------------------

//   const handleNavigate = (path) => {
//     setMenuOpen(false);
//     navigate(path);
//   };

//   // ==========================================================
//   // RENDER
//   // ==========================================================

//   return (
//     <motion.aside
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{
//         duration: 0.4,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className={`
//         fixed inset-y-0 left-0 z-50 flex flex-col
//         w-[260px] max-w-[85vw]
//         border-r border-black/[0.08]
//         bg-white
//         dark:border-white/[0.06]
//         dark:bg-[#0a0b0e]
//         transition-[width,translate] duration-300 ease-out
//         ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
//         lg:translate-x-0
//         ${collapsed ? "lg:w-[72px]" : "lg:w-[260px]"}
//       `}
//     >
//       {/* =====================================================
//           CUSTOM SCROLLBAR
//       ====================================================== */}

//       <style>{`
//         .sidebar-scrollbar::-webkit-scrollbar {
//           width: 6px;
//           height: 6px;
//         }

//         .sidebar-scrollbar::-webkit-scrollbar-track {
//           background: transparent;
//         }

//         .sidebar-scrollbar::-webkit-scrollbar-thumb {
//           background: rgba(120,120,130,0.35);
//           border-radius: 9999px;
//         }

//         .sidebar-scrollbar {
//           scrollbar-width: thin;
//         }
//       `}</style>

//       {/* =====================================================
//           BRAND HEADER
//       ====================================================== */}

//       <motion.div
//         layout
//         className={`
//           flex h-[68px] shrink-0 items-center
//           border-b border-black/[0.06]
//           dark:border-white/[0.06]
//           ${collapsed ? "justify-center px-2" : "px-5"}
//         `}
//       >
//         <motion.div
//           layout
//           className={`flex min-w-0 items-center ${
//             collapsed ? "justify-center" : "gap-2.5"
//           }`}
//         >
//           {/* Brand logo: water drop <-> water tree */}
//           <motion.div
//             whileTap={{ scale: 0.95 }}
//             onMouseEnter={() => setLogoHover(true)}
//             onMouseLeave={() => setLogoHover(false)}
//             onFocus={() => setLogoHover(true)}
//             onBlur={() => setLogoHover(false)}
//             tabIndex={0}
//             role="img"
//             aria-label="JEEVA"
//             className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center outline-none"
//           >
//             <SidebarLogo tree={logoHover || callLive} />
//           </motion.div>

//           {/* Brand name */}
//           <AnimatePresence initial={false}>
//             {!collapsed && (
//               <motion.div
//                 initial={{ opacity: 0, width: 0, x: -8 }}
//                 animate={{ opacity: 1, width: "auto", x: 0 }}
//                 exit={{ opacity: 0, width: 0, x: -8 }}
//                 transition={{ duration: 0.25 }}
//                 className="min-w-0 flex-1 overflow-hidden"
//               >
//                 <h2 className="truncate text-[15px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
//                   JEEVA
//                 </h2>

//                 <p className="mt-0.5 truncate text-[10px] font-semibold tracking-[0.1em] text-zinc-500"></p>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </motion.div>

//         {/* Collapse sidebar button (desktop only) */}
//         {!collapsed && (
//           <motion.button
//             type="button"
//             onClick={onToggle}
//             aria-label="Collapse sidebar"
//             whileHover={{ scale: 1.12, x: -3 }}
//             whileTap={{ scale: 0.9 }}
//             transition={{
//               type: "spring",
//               stiffness: 400,
//               damping: 17,
//             }}
//             className="
//               ml-auto hidden h-7 w-7 shrink-0
//               items-center justify-center rounded-md
//               text-zinc-400 hover:bg-black/[0.05]
//               hover:text-zinc-700
//               dark:text-zinc-500 dark:hover:bg-white/[0.06]
//               dark:hover:text-zinc-300
//               lg:flex
//             "
//           >
//             <motion.div
//               whileHover={{ rotate: -8 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 15,
//               }}
//             >
//               <ChevronLeft size={15} />
//             </motion.div>
//           </motion.button>
//         )}

//         {/* Close drawer button (mobile / tablet only) */}
//         <button
//           type="button"
//           onClick={onMobileClose}
//           aria-label="Close menu"
//           className="
//             ml-auto flex h-9 w-9 shrink-0
//             items-center justify-center rounded-md
//             text-zinc-500 hover:bg-black/[0.05]
//             dark:text-zinc-400 dark:hover:bg-white/[0.06]
//             lg:hidden
//           "
//         >
//           <X size={18} />
//         </button>
//       </motion.div>

//       {/* =====================================================
//           EXPAND SIDEBAR BUTTON (desktop only)
//       ====================================================== */}

//       {collapsed && (
//         <motion.button
//           type="button"
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           onClick={onToggle}
//           aria-label="Expand sidebar"
//           whileHover={{ scale: 1.15, x: 3 }}
//           whileTap={{ scale: 0.9 }}
//           transition={{
//             type: "spring",
//             stiffness: 400,
//             damping: 17,
//           }}
//           className="
//             mx-auto mt-3 flex h-7 w-7
//             items-center justify-center rounded-md
//             text-zinc-400 hover:bg-black/[0.05]
//             hover:text-zinc-700
//             dark:text-zinc-500 dark:hover:bg-white/[0.06]
//             dark:hover:text-zinc-300
//           "
//         >
//           <motion.div
//             whileHover={{ rotate: 8 }}
//             transition={{
//               type: "spring",
//               stiffness: 400,
//               damping: 15,
//             }}
//           >
//             <ChevronRight size={15} />
//           </motion.div>
//         </motion.button>
//       )}

//       {/* =====================================================
//           ROLE-BASED NAVIGATION
//       ====================================================== */}

//       <nav className="sidebar-scrollbar flex-1 overflow-y-auto px-3 py-4">
//         <div className="space-y-5">
//           {visibleNavigationGroups.map((group, groupIndex) => (
//             <motion.div
//               key={group.title}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{
//                 delay: 0.1 + groupIndex * 0.07,
//                 duration: 0.35,
//                 ease: [0.22, 1, 0.36, 1],
//               }}
//             >
//               {/* Group heading */}
//               {!collapsed && (
//                 <motion.div
//                   initial={{ opacity: 0, x: -6 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{
//                     delay: 0.15 + groupIndex * 0.07,
//                   }}
//                   className="
//                     mb-1.5 px-3 text-[10px] font-semibold
//                     tracking-[0.1em] text-zinc-400
//                     dark:text-zinc-500
//                   "
//                 >
//                   {group.title}
//                 </motion.div>
//               )}

//               {/* Divider for collapsed navigation */}
//               {collapsed && (
//                 <motion.div
//                   initial={{ scaleX: 0 }}
//                   animate={{ scaleX: 1 }}
//                   transition={{
//                     delay: 0.15 + groupIndex * 0.07,
//                     duration: 0.3,
//                   }}
//                   className="
//                     mx-2 mb-2 h-px
//                     bg-black/[0.06] dark:bg-white/[0.06]
//                   "
//                 />
//               )}

//               {/* Navigation items */}
//               <div className="space-y-0.5">
//                 {group.items.map((item, itemIndex) => (
//                   <SidebarItem
//                     key={item.path}
//                     item={item}
//                     collapsed={collapsed}
//                     index={groupIndex * 3 + itemIndex}
//                   />
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </nav>

//       {/* =====================================================
//           USER PROFILE SECTION
//       ====================================================== */}

//       <motion.div
//         ref={menuRef}
//         layout
//         className="
//           relative shrink-0 border-t
//           border-black/[0.06] p-2.5
//           dark:border-white/[0.06]
//         "
//       >
//         {/* Profile button */}
//         <motion.button
//           type="button"
//           onClick={() => setMenuOpen((prev) => !prev)}
//           whileHover={{ scale: 1.01 }}
//           whileTap={{ scale: 0.98 }}
//           className={`
//             flex w-full items-center gap-2.5
//             rounded-lg p-2 text-left
//             hover:bg-black/[0.04]
//             dark:hover:bg-white/[0.04]
//             ${collapsed ? "justify-center" : ""}
//           `}
//         >
//           {/* User initials */}
//           <motion.div
//             whileHover={{ scale: 1.1, rotate: 5 }}
//             animate={
//               menuOpen
//                 ? { scale: [1, 1.08, 1] }
//                 : { scale: 1 }
//             }
//             transition={
//               menuOpen
//                 ? {
//                     duration: 1.2,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   }
//                 : {
//                     type: "spring",
//                     stiffness: 400,
//                     damping: 17,
//                   }
//             }
//             className="
//               flex h-8 w-8 shrink-0 items-center justify-center
//               rounded-full bg-cyan-400
//               text-[11px] font-bold text-[#071318]
//             "
//           >
//             {userInitials}
//           </motion.div>

//           {/* User information */}
//           {!collapsed && (
//             <>
//               <div className="min-w-0 flex-1">
//                 <div className="flex items-center gap-1.5">
//                   <p className="truncate text-[12px] font-semibold text-zinc-900 dark:text-zinc-100">
//                     {displayName}
//                   </p>

//                   <span className="shrink-0 rounded bg-black/[0.06] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-400">
//                     {userRole}
//                   </span>
//                 </div>

//                 <p className="mt-0.5 truncate text-[10px] text-zinc-500">
//                   {userOrg}
//                 </p>
//               </div>

//               {/* Dropdown arrow */}
//               <motion.div
//                 animate={{ rotate: menuOpen ? 180 : 0 }}
//                 transition={{
//                   type: "spring",
//                   stiffness: 400,
//                   damping: 20,
//                 }}
//               >
//                 <ChevronDown
//                   size={14}
//                   className="shrink-0 text-zinc-400"
//                 />
//               </motion.div>
//             </>
//           )}
//         </motion.button>

//         {/* ===================================================
//             PROFILE DROPDOWN
//         ==================================================== */}

//         <AnimatePresence>
//           {menuOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: 12, scale: 0.94 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: 12, scale: 0.94 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 28,
//               }}
//               className={`
//                 absolute bottom-full z-50 mb-2
//                 w-[240px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl
//                 border border-black/[0.08]
//                 bg-white p-1.5
//                 shadow-[0_8px_30px_rgba(0,0,0,0.12)]
//                 dark:border-white/[0.08]
//                 dark:bg-[#15161a]
//                 dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)]
//                 ${collapsed ? "left-2" : "left-0"}
//               `}
//             >
//               {/* Organization information */}
//               <motion.div
//                 initial={{ opacity: 0, x: -8 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: 0.05 }}
//                 className="flex items-center gap-2.5 rounded-lg px-3 py-2.5"
//               >
//                 <div
//                   className="
//                     flex h-8 w-8 shrink-0 items-center justify-center
//                     rounded-lg border border-cyan-500/30
//                     bg-cyan-500/[0.08]
//                   "
//                 >
//                   <ShieldCheck
//                     size={17}
//                     className="text-cyan-500 dark:text-cyan-400"
//                   />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="truncate text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">
//                     {userOrg}
//                   </p>

//                   <p className="text-[10px] text-zinc-500">
//                     {userRole}
//                   </p>
//                 </div>
//               </motion.div>

//               <div className="my-1 h-px bg-black/[0.06] dark:bg-white/[0.06]" />

//               {/* Profile */}
//               <MenuItem
//                 icon={UserRound}
//                 label="Profile"
//                 onClick={() => handleNavigate("/settings")}
//                 delay={0.08}
//               />

//               {/* Settings */}
//               <MenuItem
//                 icon={Settings}
//                 label="Settings"
//                 onClick={() => handleNavigate("/settings")}
//                 delay={0.12}
//               />

//               {/* Feedback */}
//               <MenuItem
//                 icon={MessageSquare}
//                 label="Feedback"
//                 onClick={() => handleNavigate("/feedback")}
//                 delay={0.16}
//               />

//               {/* Theme selector */}
//               <div
//                 className="
//                   my-1 flex items-center justify-between rounded-lg
//                   px-3 py-2 text-[13px] font-medium
//                   text-zinc-700 dark:text-zinc-300
//                 "
//               >
//                 <span>Theme</span>

//                 <ThemeToggle
//                   theme={theme}
//                   onToggle={onThemeToggle}
//                 />
//               </div>

//               <div className="my-1 h-px bg-black/[0.06] dark:bg-white/[0.06]" />

//               {/* Logout */}
//               <MenuItem
//                 icon={LogOut}
//                 label="Log out"
//                 onClick={handleLogout}
//                 danger
//                 delay={0.2}
//               />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.div>
//     </motion.aside>
//   );
// }








// import React, { useState, useRef, useEffect } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";

// import {
//   LayoutDashboard,
//   Bot,
//   BookOpen,
//   Grid3X3,
//   Megaphone,
//   PhoneCall,
//   Users,
//   Cable,
//   Settings,
//   CreditCard,
//   BarChart3,
//   Building2,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   LogOut,
//   UserRound,
//   MessageSquare,
//   MessageCircle,
//   ShieldCheck,
//   History,
//   Coins,
//   Brain,
//   X,
// } from "lucide-react";

// import ThemeToggle from "./ThemeToggle";

// // Same artwork the website navbar uses (src/assets)
// import LOGO_DROP from "../assets/water-drop.png";
// import LOGO_TREE from "../assets/JeevaTree.png";

// import {
//   normalizeRole,
//   canAccessModule,
//   getRoleHome,
// } from "../utils/permissionModules";

// // ============================================================
// // ROLE-BASED NAVIGATION CONFIGURATION
// //
// // SUPERADMIN:
// // Platform-level modules.
// //
// // ADMIN:
// // Organization-level modules.
// //
// // USER:
// // Only modules permitted in permissionModules.js.
// //
// // IMPORTANT:
// // Every item's module must match ROLE_MODULES in
// // src/utils/permissionModules.js.
// //
// // A navigation item is displayed only when BOTH its module
// // permission and its optional role restriction are satisfied.
// // ============================================================

// const navigationGroups = [
//   // ----------------------------------------------------------
//   // PLATFORM
//   // ----------------------------------------------------------
//   {
//     title: "PLATFORM",
//     items: [
//       {
//         label: "Dashboard",
//         icon: LayoutDashboard,
//         module: "dashboard",
//         dashboard: true,
//       },
//       {
//         label: "Organizations",
//         icon: Building2,
//         path: "/superadmin/organizations",
//         module: "organizations",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Agents",
//         icon: Bot,
//         path: "/agents",
//         module: "agents",
//         roles: ["admin"],
//       },
//       {
//         label: "Knowledge Base",
//         icon: BookOpen,
//         path: "/knowledge-base",
//         module: "knowledge-base",
//         roles: ["admin"],
//       },
//     ],
//   },

//   // ----------------------------------------------------------
//   // SUPERADMIN PLATFORM MANAGEMENT
//   // ----------------------------------------------------------
//   {
//     title: "PLATFORM MANAGEMENT",
//     items: [
//       {
//         label: "Platform Users",
//         icon: Users,
//         path: "/superadmin/users",
//         module: "users",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Credits",
//         icon: Coins,
//         path: "/superadmin/credits",
//         module: "credits",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Transactions",
//         icon: CreditCard,
//         path: "/superadmin/transactions",
//         module: "transactions",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Platform Analytics",
//         icon: BarChart3,
//         path: "/superadmin/analytics",
//         module: "analytics",
//         roles: ["superadmin"],
//       },
//       {
//         label: "Audit Logs",
//         icon: History,
//         path: "/superadmin/audit-logs",
//         module: "audit-logs",
//         roles: ["superadmin"],
//       },
//     ],
//   },

//   // ----------------------------------------------------------
//   // ADMIN CAMPAIGNS
//   // ----------------------------------------------------------
//   {
//     title: "CAMPAIGNS",
//     items: [
//       {
//         label: "Inbound",
//         icon: Grid3X3,
//         path: "/inbound",
//         module: "campaigns",
//         roles: ["admin"],
//       },
//       {
//         label: "Outbound",
//         icon: Megaphone,
//         path: "/outbound",
//         module: "campaigns",
//         roles: ["admin"],
//       },
//     ],
//   },

//   // ----------------------------------------------------------
//   // ADMIN MANAGEMENT
//   // ----------------------------------------------------------
//   {
//     title: "MANAGEMENT",
//     items: [
//       {
//         label: "All Calls History",
//         icon: PhoneCall,
//         path: "/calls",
//         module: "calls",
//         roles: ["admin"],
//       },
//       {
//         label: "Self Learning",
//         icon: Brain,
//         path: "/self-learning",
//         module: "self-learning",
//         roles: ["admin"],
//       },
//       {
//         label: "Contacts",
//         icon: Users,
//         path: "/contacts",
//         module: "contacts",
//         roles: ["admin"],
//       },
//       {
//         label: "Integrations",
//         icon: Cable,
//         path: "/integrations",
//         module: "integrations",
//         roles: ["admin"],
//       },
//       { label: "WhatsApp", icon: MessageCircle, path: "/whatsapp", module: "integrations", roles: ["admin"] },
//     ],
//   },

//   // ----------------------------------------------------------
//   // ADMIN OPERATIONS
//   // ----------------------------------------------------------
//   {
//     title: "OPERATIONS",
//     items: [
//       {
//         label: "Phone Numbers",
//         icon: PhoneCall,
//         path: "/phone-numbers",
//         module: "phone-numbers",
//         roles: ["admin"],
//       },
//       {
//         label: "Billing",
//         icon: CreditCard,
//         path: "/billing",
//         module: "billing",
//         roles: ["admin"],
//       },
//     ],
//   },
// ];

// // ============================================================
// // HELPER FUNCTIONS
// // ============================================================

// // Generate initials for the logged-in user.
// function getInitials(name) {
//   if (!name || typeof name !== "string") return "AI";

//   const parts = name.trim().split(/\s+/).filter(Boolean);

//   if (parts.length === 0) return "AI";

//   if (parts.length === 1) {
//     return parts[0].substring(0, 2).toUpperCase();
//   }

//   return (
//     parts[0][0] + parts[parts.length - 1][0]
//   ).toUpperCase();
// }

// // Safely read JSON data from localStorage.
// function readStoredObject(key) {
//   try {
//     const raw = localStorage.getItem(key);
//     return raw ? JSON.parse(raw) : null;
//   } catch {
//     return null;
//   }
// }

// // ============================================================
// // GET AUTHENTICATED USER
// //
// // Reads the current user's information from existing auth
// // storage. Supports:
// // - JeevaAI_auth
// // - JeevaAI_user
// // - legacy user
// // ============================================================

// function getCurrentUser() {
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
//     auth.role ||
//       user.role ||
//       user.user_role ||
//       user.role_name
//   );

//   const name =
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

//   return {
//     ...user,
//     name,
//     role,
//     organization,
//   };
// }

// // ============================================================
// // ROLE DISPLAY LABEL
// // ============================================================

// function getRoleTitle(role) {
//   const titles = {
//     superadmin: "SUPERADMIN",
//     admin: "ADMIN",
//     user: "USER",
//   };

//   return titles[role] || "MEMBER";
// }

// // ============================================================
// // CURRENT USER HOOK
// //
// // Updates sidebar when authentication changes in this tab
// // or another browser tab.
// // ============================================================

// function useCurrentUser() {
//   const [user, setUser] = useState(() => getCurrentUser());

//   useEffect(() => {
//     const updateUser = () => {
//       setUser(getCurrentUser());
//     };

//     window.addEventListener("storage", updateUser);
//     window.addEventListener("auth-updated", updateUser);

//     return () => {
//       window.removeEventListener("storage", updateUser);
//       window.removeEventListener("auth-updated", updateUser);
//     };
//   }, []);

//   return user;
// }

// // ============================================================
// // SIDEBAR ITEM
// //
// // Includes active route indicator, hover animation,
// // click ripple animation and collapsed tooltip.
// // ============================================================

// function SidebarItem({ item, collapsed, index }) {
//   const Icon = item.icon;
//   const [ripple, setRipple] = useState(false);

//   const handleClick = () => {
//     setRipple(true);
//     setTimeout(() => setRipple(false), 600);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: -14 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{
//         delay: 0.06 + index * 0.035,
//         duration: 0.35,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//     >
//       <NavLink
//         to={item.path}
//         title={collapsed ? item.label : undefined}
//         onClick={handleClick}
//         className={({ isActive }) => `
//           group relative flex items-center gap-3
//           rounded-lg overflow-hidden
//           ${collapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5 lg:py-2"}
//           text-[13px] font-medium
//           transition-all duration-200
//           ${
//             isActive
//               ? "bg-gradient-to-r from-cyan-500/[0.14] to-cyan-500/[0.03] text-cyan-600 dark:from-cyan-400/[0.16] dark:to-cyan-400/[0.03] dark:text-cyan-400"
//               : "text-zinc-600 hover:bg-gradient-to-r hover:from-black/[0.05] hover:to-transparent hover:text-zinc-900 dark:text-zinc-400 dark:hover:from-white/[0.06] dark:hover:to-transparent dark:hover:text-zinc-100"
//           }
//         `}
//       >
//         {({ isActive }) => (
//           <>
//             {/* Active route indicator */}
//             <AnimatePresence>
//               {isActive && (
//                 <>
//                   <motion.span
//                     layoutId="sidebar-active-indicator"
//                     initial={{ opacity: 0, scaleY: 0 }}
//                     animate={{ opacity: 1, scaleY: 1 }}
//                     exit={{ opacity: 0, scaleY: 0 }}
//                     transition={{
//                       duration: 0.25,
//                       type: "spring",
//                       stiffness: 400,
//                     }}
//                     className="
//                       absolute left-0 top-1/2
//                       h-6 w-[3px]
//                       -translate-y-1/2
//                       rounded-r-full
//                       bg-cyan-500
//                       dark:bg-cyan-400
//                     "
//                   />

//                   <motion.span
//                     layoutId="sidebar-active-glow"
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="
//                       pointer-events-none absolute left-0 top-1/2
//                       h-6 w-6 -translate-y-1/2 -translate-x-2
//                       rounded-full bg-cyan-500/25 blur-md
//                       dark:bg-cyan-400/30
//                     "
//                   />
//                 </>
//               )}
//             </AnimatePresence>

//             {/* Click ripple effect */}
//             <AnimatePresence>
//               {ripple && (
//                 <motion.span
//                   initial={{ scale: 0, opacity: 0.6 }}
//                   animate={{ scale: 4, opacity: 0 }}
//                   exit={{ opacity: 0 }}
//                   transition={{
//                     duration: 0.6,
//                     ease: "easeOut",
//                   }}
//                   className="
//                     pointer-events-none absolute left-1/2 top-1/2
//                     h-8 w-8 -translate-x-1/2 -translate-y-1/2
//                     rounded-full bg-cyan-400/40
//                   "
//                 />
//               )}
//             </AnimatePresence>

//             {/* Navigation icon */}
//             <motion.div
//               whileHover={{
//                 scale: 1.2,
//                 rotate: isActive ? 0 : 6,
//               }}
//               whileTap={{ scale: 0.85 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 17,
//               }}
//               className="relative z-10 shrink-0"
//             >
//               {isActive ? (
//                 <motion.div
//                   animate={{ scale: [1, 1.08, 1] }}
//                   transition={{
//                     duration: 2.4,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   }}
//                 >
//                   <Icon size={17} strokeWidth={2.2} />
//                 </motion.div>
//               ) : (
//                 <Icon size={17} strokeWidth={1.8} />
//               )}
//             </motion.div>

//             {/* Navigation label */}
//             <AnimatePresence initial={false}>
//               {!collapsed && (
//                 <motion.span
//                   initial={{ opacity: 0, x: -8 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: -8 }}
//                   transition={{
//                     duration: 0.2,
//                     ease: "easeOut",
//                   }}
//                   className="truncate relative z-10"
//                 >
//                   {item.label}
//                 </motion.span>
//               )}
//             </AnimatePresence>
//           </>
//         )}
//       </NavLink>
//     </motion.div>
//   );
// }

// // ============================================================
// // PROFILE DROPDOWN ITEM
// // ============================================================

// function MenuItem({
//   icon: Icon,
//   label,
//   onClick,
//   danger = false,
//   delay = 0,
// }) {
//   return (
//     <motion.button
//       type="button"
//       initial={{ opacity: 0, x: -8 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ delay, duration: 0.2 }}
//       onClick={onClick}
//       whileHover={{ x: 5, scale: 1.02 }}
//       whileTap={{ scale: 0.97 }}
//       className={`
//         flex w-full items-center gap-3
//         rounded-lg px-3 py-2.5
//         text-left text-[13px] font-medium
//         transition-colors
//         ${
//           danger
//             ? "text-red-500 hover:bg-red-500/[0.08] dark:text-red-400 dark:hover:bg-red-500/[0.10]"
//             : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"
//         }
//       `}
//     >
//       <motion.div
//         whileHover={{ scale: 1.15, rotate: 4 }}
//         transition={{
//           type: "spring",
//           stiffness: 400,
//           damping: 17,
//         }}
//       >
//         <Icon size={16} className="shrink-0" />
//       </motion.div>

//       <span>{label}</span>
//     </motion.button>
//   );
// }

// // ============================================================
// // SIDEBAR LOGO
// //
// // Water drop at rest. On hover / focus, or while a demo call
// // is live, it swirls into the water tree (same behaviour as
// // the website navbar logo).
// // ============================================================

// function SidebarLogo({ tree }) {
//   return (
//     <span
//       className="relative block h-10 w-10 shrink-0"
//       style={{ filter: "drop-shadow(0 0 8px rgba(0, 229, 255, 0.35))" }}
//       aria-hidden="true"
//     >
//       {/* Swirling water ring while it morphs */}
//       <motion.span
//         key={tree ? "to-tree" : "to-drop"}
//         initial={{
//           opacity: 0,
//           rotate: 0,
//           scale: tree ? 0.6 : 1.25,
//         }}
//         animate={{
//           opacity: [0, 1, 0],
//           rotate: tree ? 360 : -360,
//           scale: tree ? 1.25 : 0.6,
//         }}
//         transition={{ duration: 1.1, ease: "easeOut" }}
//         className="pointer-events-none absolute -inset-[3px] rounded-full"
//         style={{
//           background:
//             "conic-gradient(from 0deg, rgba(0,229,255,0) 0deg, rgba(0,229,255,0.6) 80deg, rgba(0,229,255,0) 180deg, rgba(120,200,255,0.5) 260deg, rgba(0,229,255,0) 360deg)",
//           WebkitMask:
//             "radial-gradient(circle, transparent 58%, #000 62%, #000 76%, transparent 80%)",
//           mask: "radial-gradient(circle, transparent 58%, #000 62%, #000 76%, transparent 80%)",
//         }}
//       />

//       {/* Water drop (rest) */}
//       <motion.span
//         className="absolute inset-0 block"
//         initial={false}
//         animate={
//           tree
//             ? { opacity: 0, rotate: 540, scale: 0.2, filter: "blur(6px)" }
//             : { opacity: 1, rotate: 0, scale: 1, filter: "blur(0px)" }
//         }
//         transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
//       >
//         <motion.img
//           src={LOGO_DROP}
//           alt=""
//           draggable={false}
//           className="block h-full w-full select-none object-contain"
//           animate={{ y: [0, -1.5, 0], scale: [1, 1.03, 1] }}
//           transition={{
//             duration: 4.5,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />
//       </motion.span>

//       {/* Water tree (hover / live call) */}
//       <motion.span
//         className="absolute inset-0 block"
//         initial={false}
//         animate={
//           tree
//             ? { opacity: 1, rotate: 0, scale: 1.12, filter: "blur(0px)" }
//             : { opacity: 0, rotate: -200, scale: 0.25, filter: "blur(6px)" }
//         }
//         transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
//       >
//         <motion.img
//           src={LOGO_TREE}
//           alt=""
//           draggable={false}
//           className="block h-full w-full select-none object-contain"
//           style={{ transformOrigin: "50% 90%" }}
//           animate={{ rotate: [-1.5, 1.5, -1.5] }}
//           transition={{
//             duration: 5,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />
//       </motion.span>
//     </span>
//   );
// }

// // ============================================================
// // MAIN SIDEBAR COMPONENT
// //
// // Desktop (lg and up): fixed sidebar, collapsible.
// // Mobile / tablet: slide-in drawer controlled by the Layout
// // through `mobileOpen` and `onMobileClose`.
// // ============================================================

// export default function Sidebar({
//   collapsed = false,
//   onToggle,
//   theme,
//   onThemeToggle,
//   mobileOpen = false,
//   onMobileClose,
// }) {
//   const navigate = useNavigate();

//   const [menuOpen, setMenuOpen] = useState(false);
//   const menuRef = useRef(null);

//   // Logo: drop at rest -> tree on hover / focus / live call
//   const [logoHover, setLogoHover] = useState(false);
//   const [callLive, setCallLive] = useState(false);

//   useEffect(() => {
//     const onCallState = (event) =>
//       setCallLive(!!(event.detail && event.detail.live));

//     window.addEventListener("jeeva-call-state", onCallState);

//     return () => {
//       window.removeEventListener("jeeva-call-state", onCallState);
//     };
//   }, []);

//   const user = useCurrentUser();

//   // ----------------------------------------------------------
//   // CURRENT USER DETAILS
//   // ----------------------------------------------------------

//   const userInitials = getInitials(user?.name);
//   const userName = user?.name || "Guest User";
//   const userRole = getRoleTitle(user?.role);
//   const userOrg = user?.organization || "JeevaAI";

//   const displayName =
//     userName.length > 16
//       ? userName.substring(0, 14) + "..."
//       : userName;

//   // ----------------------------------------------------------
//   // ROLE-BASED NAVIGATION
//   //
//   // Module permissions come from permissionModules.js.
//   // Backend RBAC remains the final authority for API access.
//   // ----------------------------------------------------------

//   const roleHome = getRoleHome(user?.role);

//   const visibleNavigationGroups = navigationGroups
//     .map((group) => ({
//       ...group,
//       items: group.items
//         .filter((item) => {
//           const moduleAllowed = canAccessModule(
//             user?.role,
//             item.module
//           );

//           const roleAllowed =
//             !item.roles || item.roles.includes(user?.role);

//           return moduleAllowed && roleAllowed;
//         })
//         .map((item) => ({
//           ...item,
//           path: item.dashboard ? roleHome : item.path,
//         })),
//     }))
//     .filter((group) => group.items.length > 0);

//   // ----------------------------------------------------------
//   // CLOSE PROFILE MENU WHEN CLICKING OUTSIDE
//   // ----------------------------------------------------------

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         menuRef.current &&
//         !menuRef.current.contains(event.target)
//       ) {
//         setMenuOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);

//     return () => {
//       document.removeEventListener(
//         "mousedown",
//         handleClickOutside
//       );
//     };
//   }, []);

//   // ----------------------------------------------------------
//   // CLOSE PROFILE MENU WITH ESCAPE KEY
//   // ----------------------------------------------------------

//   useEffect(() => {
//     const handleKey = (event) => {
//       if (event.key === "Escape") {
//         setMenuOpen(false);
//       }
//     };

//     document.addEventListener("keydown", handleKey);

//     return () => {
//       document.removeEventListener("keydown", handleKey);
//     };
//   }, []);

//   // ----------------------------------------------------------
//   // LOGOUT
//   //
//   // Clears the authentication values used by this project.
//   // ----------------------------------------------------------

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("JeevaAI_user");
//     localStorage.removeItem("JeevaAI_auth");
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("refresh_token");

//     window.dispatchEvent(new Event("auth-updated"));

//     setMenuOpen(false);

//     navigate("/login", { replace: true });
//   };

//   // ----------------------------------------------------------
//   // PROFILE MENU NAVIGATION
//   // ----------------------------------------------------------

//   const handleNavigate = (path) => {
//     setMenuOpen(false);
//     navigate(path);
//   };

//   // ==========================================================
//   // RENDER
//   // ==========================================================

//   return (
//     <motion.aside
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{
//         duration: 0.4,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//       className={`
//         fixed inset-y-0 left-0 z-50 flex flex-col
//         w-[260px] max-w-[85vw]
//         border-r border-black/[0.08]
//         bg-white
//         dark:border-white/[0.06]
//         dark:bg-[#0a0b0e]
//         transition-[width,translate] duration-300 ease-out
//         ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
//         lg:translate-x-0
//         ${collapsed ? "lg:w-[72px]" : "lg:w-[260px]"}
//       `}
//     >
//       {/* =====================================================
//           CUSTOM SCROLLBAR
//       ====================================================== */}

//       <style>{`
//         .sidebar-scrollbar::-webkit-scrollbar {
//           width: 6px;
//           height: 6px;
//         }

//         .sidebar-scrollbar::-webkit-scrollbar-track {
//           background: transparent;
//         }

//         .sidebar-scrollbar::-webkit-scrollbar-thumb {
//           background: rgba(120,120,130,0.35);
//           border-radius: 9999px;
//         }

//         .sidebar-scrollbar {
//           scrollbar-width: thin;
//         }
//       `}</style>

//       {/* =====================================================
//           BRAND HEADER
//       ====================================================== */}

//       <motion.div
//         layout
//         className={`
//           flex h-[68px] shrink-0 items-center
//           border-b border-black/[0.06]
//           dark:border-white/[0.06]
//           ${collapsed ? "justify-center px-2" : "px-5"}
//         `}
//       >
//         <motion.div
//           layout
//           className={`flex min-w-0 items-center ${
//             collapsed ? "justify-center" : "gap-2.5"
//           }`}
//         >
//           {/* Brand logo: water drop <-> water tree */}
//           <motion.div
//             whileTap={{ scale: 0.95 }}
//             onMouseEnter={() => setLogoHover(true)}
//             onMouseLeave={() => setLogoHover(false)}
//             onFocus={() => setLogoHover(true)}
//             onBlur={() => setLogoHover(false)}
//             tabIndex={0}
//             role="img"
//             aria-label="JeevaAI"
//             className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center outline-none"
//           >
//             <SidebarLogo tree={logoHover || callLive} />
//           </motion.div>

//           {/* Brand name */}
//           <AnimatePresence initial={false}>
//             {!collapsed && (
//               <motion.div
//                 initial={{ opacity: 0, width: 0, x: -8 }}
//                 animate={{ opacity: 1, width: "auto", x: 0 }}
//                 exit={{ opacity: 0, width: 0, x: -8 }}
//                 transition={{ duration: 0.25 }}
//                 className="min-w-0 flex-1 overflow-hidden"
//               >
//                 <style>{'@import url("https://fonts.googleapis.com/css2?family=Elsie+Swash+Caps:wght@900&display=swap");'}</style>
//                 <h2
//                   className="truncate pr-1 text-[22px] leading-tight text-zinc-900 dark:text-zinc-100"
//                   style={{ fontFamily: '"Elsie Swash Caps", serif', fontWeight: 900 }}
//                 >
//                   JeevaAI
//                 </h2>

//                 <p className="mt-0.5 truncate text-[10px] font-semibold tracking-[0.1em] text-zinc-500"></p>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </motion.div>

//         {/* Collapse sidebar button (desktop only) */}
//         {!collapsed && (
//           <motion.button
//             type="button"
//             onClick={onToggle}
//             aria-label="Collapse sidebar"
//             whileHover={{ scale: 1.12, x: -3 }}
//             whileTap={{ scale: 0.9 }}
//             transition={{
//               type: "spring",
//               stiffness: 400,
//               damping: 17,
//             }}
//             className="
//               ml-auto hidden h-7 w-7 shrink-0
//               items-center justify-center rounded-md
//               text-zinc-400 hover:bg-black/[0.05]
//               hover:text-zinc-700
//               dark:text-zinc-500 dark:hover:bg-white/[0.06]
//               dark:hover:text-zinc-300
//               lg:flex
//             "
//           >
//             <motion.div
//               whileHover={{ rotate: -8 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 15,
//               }}
//             >
//               <ChevronLeft size={15} />
//             </motion.div>
//           </motion.button>
//         )}

//         {/* Close drawer button (mobile / tablet only) */}
//         <button
//           type="button"
//           onClick={onMobileClose}
//           aria-label="Close menu"
//           className="
//             ml-auto flex h-9 w-9 shrink-0
//             items-center justify-center rounded-md
//             text-zinc-500 hover:bg-black/[0.05]
//             dark:text-zinc-400 dark:hover:bg-white/[0.06]
//             lg:hidden
//           "
//         >
//           <X size={18} />
//         </button>
//       </motion.div>

//       {/* =====================================================
//           EXPAND SIDEBAR BUTTON (desktop only)
//       ====================================================== */}

//       {collapsed && (
//         <motion.button
//           type="button"
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           onClick={onToggle}
//           aria-label="Expand sidebar"
//           whileHover={{ scale: 1.15, x: 3 }}
//           whileTap={{ scale: 0.9 }}
//           transition={{
//             type: "spring",
//             stiffness: 400,
//             damping: 17,
//           }}
//           className="
//             mx-auto mt-3 flex h-7 w-7
//             items-center justify-center rounded-md
//             text-zinc-400 hover:bg-black/[0.05]
//             hover:text-zinc-700
//             dark:text-zinc-500 dark:hover:bg-white/[0.06]
//             dark:hover:text-zinc-300
//           "
//         >
//           <motion.div
//             whileHover={{ rotate: 8 }}
//             transition={{
//               type: "spring",
//               stiffness: 400,
//               damping: 15,
//             }}
//           >
//             <ChevronRight size={15} />
//           </motion.div>
//         </motion.button>
//       )}

//       {/* =====================================================
//           ROLE-BASED NAVIGATION
//       ====================================================== */}

//       <nav className="sidebar-scrollbar flex-1 overflow-y-auto px-3 py-4">
//         <div className="space-y-5">
//           {visibleNavigationGroups.map((group, groupIndex) => (
//             <motion.div
//               key={group.title}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{
//                 delay: 0.1 + groupIndex * 0.07,
//                 duration: 0.35,
//                 ease: [0.22, 1, 0.36, 1],
//               }}
//             >
//               {/* Group heading */}
//               {!collapsed && (
//                 <motion.div
//                   initial={{ opacity: 0, x: -6 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{
//                     delay: 0.15 + groupIndex * 0.07,
//                   }}
//                   className="
//                     mb-1.5 px-3 text-[10px] font-semibold
//                     tracking-[0.1em] text-zinc-400
//                     dark:text-zinc-500
//                   "
//                 >
//                   {group.title}
//                 </motion.div>
//               )}

//               {/* Divider for collapsed navigation */}
//               {collapsed && (
//                 <motion.div
//                   initial={{ scaleX: 0 }}
//                   animate={{ scaleX: 1 }}
//                   transition={{
//                     delay: 0.15 + groupIndex * 0.07,
//                     duration: 0.3,
//                   }}
//                   className="
//                     mx-2 mb-2 h-px
//                     bg-black/[0.06] dark:bg-white/[0.06]
//                   "
//                 />
//               )}

//               {/* Navigation items */}
//               <div className="space-y-0.5">
//                 {group.items.map((item, itemIndex) => (
//                   <SidebarItem
//                     key={item.path}
//                     item={item}
//                     collapsed={collapsed}
//                     index={groupIndex * 3 + itemIndex}
//                   />
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </nav>

//       {/* =====================================================
//           USER PROFILE SECTION
//       ====================================================== */}

//       <motion.div
//         ref={menuRef}
//         layout
//         className="
//           relative shrink-0 border-t
//           border-black/[0.06] p-2.5
//           dark:border-white/[0.06]
//         "
//       >
//         {/* Profile button */}
//         <motion.button
//           type="button"
//           onClick={() => setMenuOpen((prev) => !prev)}
//           whileHover={{ scale: 1.01 }}
//           whileTap={{ scale: 0.98 }}
//           className={`
//             flex w-full items-center gap-2.5
//             rounded-lg p-2 text-left
//             hover:bg-black/[0.04]
//             dark:hover:bg-white/[0.04]
//             ${collapsed ? "justify-center" : ""}
//           `}
//         >
//           {/* User initials */}
//           <motion.div
//             whileHover={{ scale: 1.1, rotate: 5 }}
//             animate={
//               menuOpen
//                 ? { scale: [1, 1.08, 1] }
//                 : { scale: 1 }
//             }
//             transition={
//               menuOpen
//                 ? {
//                     duration: 1.2,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   }
//                 : {
//                     type: "spring",
//                     stiffness: 400,
//                     damping: 17,
//                   }
//             }
//             className="
//               flex h-8 w-8 shrink-0 items-center justify-center
//               rounded-full bg-cyan-400
//               text-[11px] font-bold text-[#071318]
//             "
//           >
//             {userInitials}
//           </motion.div>

//           {/* User information */}
//           {!collapsed && (
//             <>
//               <div className="min-w-0 flex-1">
//                 <div className="flex items-center gap-1.5">
//                   <p className="truncate text-[12px] font-semibold text-zinc-900 dark:text-zinc-100">
//                     {displayName}
//                   </p>

//                   <span className="shrink-0 rounded bg-black/[0.06] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-400">
//                     {userRole}
//                   </span>
//                 </div>

//                 <p className="mt-0.5 truncate text-[10px] text-zinc-500">
//                   {userOrg}
//                 </p>
//               </div>

//               {/* Dropdown arrow */}
//               <motion.div
//                 animate={{ rotate: menuOpen ? 180 : 0 }}
//                 transition={{
//                   type: "spring",
//                   stiffness: 400,
//                   damping: 20,
//                 }}
//               >
//                 <ChevronDown
//                   size={14}
//                   className="shrink-0 text-zinc-400"
//                 />
//               </motion.div>
//             </>
//           )}
//         </motion.button>

//         {/* ===================================================
//             PROFILE DROPDOWN
//         ==================================================== */}

//         <AnimatePresence>
//           {menuOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: 12, scale: 0.94 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: 12, scale: 0.94 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 28,
//               }}
//               className={`
//                 absolute bottom-full z-50 mb-2
//                 w-[240px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl
//                 border border-black/[0.08]
//                 bg-white p-1.5
//                 shadow-[0_8px_30px_rgba(0,0,0,0.12)]
//                 dark:border-white/[0.08]
//                 dark:bg-[#15161a]
//                 dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)]
//                 ${collapsed ? "left-2" : "left-0"}
//               `}
//             >
//               {/* Organization information */}
//               <motion.div
//                 initial={{ opacity: 0, x: -8 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: 0.05 }}
//                 className="flex items-center gap-2.5 rounded-lg px-3 py-2.5"
//               >
//                 <div
//                   className="
//                     flex h-8 w-8 shrink-0 items-center justify-center
//                     rounded-lg border border-cyan-500/30
//                     bg-cyan-500/[0.08]
//                   "
//                 >
//                   <ShieldCheck
//                     size={17}
//                     className="text-cyan-500 dark:text-cyan-400"
//                   />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="truncate text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">
//                     {userOrg}
//                   </p>

//                   <p className="text-[10px] text-zinc-500">
//                     {userRole}
//                   </p>
//                 </div>
//               </motion.div>

//               <div className="my-1 h-px bg-black/[0.06] dark:bg-white/[0.06]" />

//               {/* Profile */}
//               <MenuItem
//                 icon={UserRound}
//                 label="Profile"
//                 onClick={() => handleNavigate("/settings")}
//                 delay={0.08}
//               />

//               {/* Settings */}
//               <MenuItem
//                 icon={Settings}
//                 label="Settings"
//                 onClick={() => handleNavigate("/settings")}
//                 delay={0.12}
//               />

//               {/* Feedback */}
//               <MenuItem
//                 icon={MessageSquare}
//                 label="Feedback"
//                 onClick={() => handleNavigate("/feedback")}
//                 delay={0.16}
//               />

//               {/* Theme selector */}
//               <div
//                 className="
//                   my-1 flex items-center justify-between rounded-lg
//                   px-3 py-2 text-[13px] font-medium
//                   text-zinc-700 dark:text-zinc-300
//                 "
//               >
//                 <span>Theme</span>

//                 <ThemeToggle
//                   theme={theme}
//                   onToggle={onThemeToggle}
//                 />
//               </div>

//               <div className="my-1 h-px bg-black/[0.06] dark:bg-white/[0.06]" />

//               {/* Logout */}
//               <MenuItem
//                 icon={LogOut}
//                 label="Log out"
//                 onClick={handleLogout}
//                 danger
//                 delay={0.2}
//               />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.div>
//     </motion.aside>
//   );
// }







import React, { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  LayoutDashboard,
  Bot,
  BookOpen,
  Grid3X3,
  Megaphone,
  PhoneCall,
  Users,
  Cable,
  Settings,
  CreditCard,
  BarChart3,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  UserRound,
  MessageSquare,
  MessageCircle,
  ShieldCheck,
  History,
  Coins,
  Brain,
  X,
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";

import LOGO_DROP from "../assets/water-drop.png";
import LOGO_TREE from "../assets/JeevaTree.png";

import {
  normalizeRole,
  canAccessModule,
  getRoleHome,
} from "../utils/permissionModules";

// ============================================================
// ROLE-BASED NAVIGATION
// ============================================================

const navigationGroups = [
  {
    title: "PLATFORM",
    items: [
      {
        label: "Dashboard",
        icon: LayoutDashboard,
        module: "dashboard",
        dashboard: true,
      },
      {
        label: "Organizations",
        icon: Building2,
        path: "/superadmin/organizations",
        module: "organizations",
        roles: ["superadmin"],
      },
      {
        label: "Agents",
        icon: Bot,
        path: "/agents",
        module: "agents",
        roles: ["admin"],
      },
      {
        label: "Knowledge Base",
        icon: BookOpen,
        path: "/knowledge-base",
        module: "knowledge-base",
        roles: ["admin"],
      },
    ],
  },

  // ==========================================================
  // SUPERADMIN PLATFORM MANAGEMENT
  // ==========================================================

  {
    title: "PLATFORM MANAGEMENT",
    items: [
      {
        label: "Platform Users",
        icon: Users,
        path: "/superadmin/users",
        module: "users",
        roles: ["superadmin"],
      },

      // NEW: DEMO LEADS
      {
        label: "Demo Leads",
        icon: PhoneCall,
        path: "/superadmin/live-demos",
        module: "demo-leads",
        roles: ["superadmin"],
      },

      {
        label: "Credits",
        icon: Coins,
        path: "/superadmin/credits",
        module: "credits",
        roles: ["superadmin"],
      },
      {
        label: "Transactions",
        icon: CreditCard,
        path: "/superadmin/transactions",
        module: "transactions",
        roles: ["superadmin"],
      },
      {
        label: "Platform Analytics",
        icon: BarChart3,
        path: "/superadmin/analytics",
        module: "analytics",
        roles: ["superadmin"],
      },
      {
        label: "Audit Logs",
        icon: History,
        path: "/superadmin/audit-logs",
        module: "audit-logs",
        roles: ["superadmin"],
      },
    ],
  },

  // ==========================================================
  // ADMIN CAMPAIGNS
  // ==========================================================

  {
    title: "CAMPAIGNS",
    items: [
      {
        label: "Inbound",
        icon: Grid3X3,
        path: "/inbound",
        module: "campaigns",
        roles: ["admin"],
      },
      {
        label: "Outbound",
        icon: Megaphone,
        path: "/outbound",
        module: "campaigns",
        roles: ["admin"],
      },
    ],
  },

  // ==========================================================
  // ADMIN MANAGEMENT
  // ==========================================================

  {
    title: "MANAGEMENT",
    items: [
      {
        label: "All Calls History",
        icon: PhoneCall,
        path: "/calls",
        module: "calls",
        roles: ["admin"],
      },
      {
        label: "Self Learning",
        icon: Brain,
        path: "/self-learning",
        module: "self-learning",
        roles: ["admin"],
      },
      {
        label: "Contacts",
        icon: Users,
        path: "/contacts",
        module: "contacts",
        roles: ["admin"],
      },
      {
        label: "Integrations",
        icon: Cable,
        path: "/integrations",
        module: "integrations",
        roles: ["admin"],
      },
      {
        label: "WhatsApp",
        icon: MessageCircle,
        path: "/whatsapp",
        module: "integrations",
        roles: ["admin"],
      },
    ],
  },

  // ==========================================================
  // ADMIN OPERATIONS
  // ==========================================================

  {
    title: "OPERATIONS",
    items: [
      {
        label: "Phone Numbers",
        icon: PhoneCall,
        path: "/phone-numbers",
        module: "phone-numbers",
        roles: ["admin"],
      },
      {
        label: "Billing",
        icon: CreditCard,
        path: "/billing",
        module: "billing",
        roles: ["admin"],
      },
    ],
  },
];

// ============================================================
// HELPER FUNCTIONS
// ============================================================

function getInitials(name) {
  if (!name || typeof name !== "string") return "AI";

  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "AI";

  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }

  return (
    parts[0][0] + parts[parts.length - 1][0]
  ).toUpperCase();
}

function readStoredObject(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// ============================================================
// GET CURRENT USER
// ============================================================


function getCurrentUser() {
  const auth = readStoredObject("JeevaAI_auth") || {};

  const authUser = auth.user || auth.data?.user || {};
  const savedUser = readStoredObject("JeevaAI_user") || {};
  const legacyUser = readStoredObject("user") || {};

  const user = {
    ...legacyUser,
    ...savedUser,
    ...authUser,
  };

  const rawRole =
    auth.role ||
    user.role ||
    user.role_name ||
    user.user_role ||
    auth.data?.role;

  const role = normalizeRole(
    typeof rawRole === "object"
      ? rawRole?.name || rawRole?.role || rawRole?.value
      : rawRole
  );

  const name =
    user.full_name ||
    user.name ||
    [user.first_name, user.last_name].filter(Boolean).join(" ") ||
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

  return {
    ...user,
    name,
    role,
    organization,
  };
}

// ============================================================
// ROLE DISPLAY
// ============================================================

function getRoleTitle(role) {
  const titles = {
    superadmin: "SUPERADMIN",
    admin: "ADMIN",
    user: "USER",
  };

  return titles[role] || "MEMBER";
}

// ============================================================
// CURRENT USER HOOK
// ============================================================

function useCurrentUser() {
  const [user, setUser] = useState(() => getCurrentUser());

  useEffect(() => {
    const updateUser = () => {
      setUser(getCurrentUser());
    };

    window.addEventListener("storage", updateUser);
    window.addEventListener("auth-updated", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
      window.removeEventListener("auth-updated", updateUser);
    };
  }, []);

  return user;
}

// ============================================================
// SIDEBAR ITEM
// ============================================================

function SidebarItem({ item, collapsed, index }) {
  const Icon = item.icon;
  const [ripple, setRipple] = useState(false);

  const handleClick = () => {
    setRipple(true);
    setTimeout(() => setRipple(false), 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        delay: 0.06 + index * 0.035,
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <NavLink
        to={item.path}
        title={collapsed ? item.label : undefined}
        onClick={handleClick}
        className={({ isActive }) => `
          group relative flex items-center gap-3
          rounded-lg overflow-hidden
          ${collapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5 lg:py-2"}
          text-[13px] font-medium
          transition-all duration-200
          ${
            isActive
              ? "bg-gradient-to-r from-cyan-500/[0.14] to-cyan-500/[0.03] text-cyan-600 dark:from-cyan-400/[0.16] dark:to-cyan-400/[0.03] dark:text-cyan-400"
              : "text-zinc-600 hover:bg-gradient-to-r hover:from-black/[0.05] hover:to-transparent hover:text-zinc-900 dark:text-zinc-400 dark:hover:from-white/[0.06] dark:hover:to-transparent dark:hover:text-zinc-100"
          }
        `}
      >
        {({ isActive }) => (
          <>
            <AnimatePresence>
              {isActive && (
                <>
                  <motion.span
                    layoutId="sidebar-active-indicator"
                    initial={{ opacity: 0, scaleY: 0 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    exit={{ opacity: 0, scaleY: 0 }}
                    transition={{
                      duration: 0.25,
                      type: "spring",
                      stiffness: 400,
                    }}
                    className="
                      absolute left-0 top-1/2
                      h-6 w-[3px]
                      -translate-y-1/2
                      rounded-r-full
                      bg-cyan-500 dark:bg-cyan-400
                    "
                  />

                  <motion.span
                    layoutId="sidebar-active-glow"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="
                      pointer-events-none absolute left-0 top-1/2
                      h-6 w-6 -translate-y-1/2 -translate-x-2
                      rounded-full bg-cyan-500/25 blur-md
                      dark:bg-cyan-400/30
                    "
                  />
                </>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {ripple && (
                <motion.span
                  initial={{ scale: 0, opacity: 0.6 }}
                  animate={{ scale: 4, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: "easeOut",
                  }}
                  className="
                    pointer-events-none absolute left-1/2 top-1/2
                    h-8 w-8 -translate-x-1/2 -translate-y-1/2
                    rounded-full bg-cyan-400/40
                  "
                />
              )}
            </AnimatePresence>

            <motion.div
              whileHover={{
                scale: 1.2,
                rotate: isActive ? 0 : 6,
              }}
              whileTap={{ scale: 0.85 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 17,
              }}
              className="relative z-10 shrink-0"
            >
              {isActive ? (
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Icon size={17} strokeWidth={2.2} />
                </motion.div>
              ) : (
                <Icon size={17} strokeWidth={1.8} />
              )}
            </motion.div>

            <AnimatePresence initial={false}>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{
                    duration: 0.2,
                    ease: "easeOut",
                  }}
                  className="truncate relative z-10"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </>
        )}
      </NavLink>
    </motion.div>
  );
}

// ============================================================
// PROFILE MENU ITEM
// ============================================================

function MenuItem({
  icon: Icon,
  label,
  onClick,
  danger = false,
  delay = 0,
}) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.2 }}
      onClick={onClick}
      whileHover={{ x: 5, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={`
        flex w-full items-center gap-3
        rounded-lg px-3 py-2.5
        text-left text-[13px] font-medium
        transition-colors
        ${
          danger
            ? "text-red-500 hover:bg-red-500/[0.08] dark:text-red-400 dark:hover:bg-red-500/[0.10]"
            : "text-zinc-700 hover:bg-black/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.05]"
        }
      `}
    >
      <motion.div
        whileHover={{ scale: 1.15, rotate: 4 }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 17,
        }}
      >
        <Icon size={16} className="shrink-0" />
      </motion.div>

      <span>{label}</span>
    </motion.button>
  );
}

// ============================================================
// SIDEBAR LOGO
// ============================================================

function SidebarLogo({ tree }) {
  return (
    <span
      className="relative block h-10 w-10 shrink-0"
      style={{
        filter: "drop-shadow(0 0 8px rgba(0, 229, 255, 0.35))",
      }}
      aria-hidden="true"
    >
      <motion.span
        key={tree ? "to-tree" : "to-drop"}
        initial={{
          opacity: 0,
          rotate: 0,
          scale: tree ? 0.6 : 1.25,
        }}
        animate={{
          opacity: [0, 1, 0],
          rotate: tree ? 360 : -360,
          scale: tree ? 1.25 : 0.6,
        }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="pointer-events-none absolute -inset-[3px] rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(0,229,255,0) 0deg, rgba(0,229,255,0.6) 80deg, rgba(0,229,255,0) 180deg, rgba(120,200,255,0.5) 260deg, rgba(0,229,255,0) 360deg)",
          WebkitMask:
            "radial-gradient(circle, transparent 58%, #000 62%, #000 76%, transparent 80%)",
          mask: "radial-gradient(circle, transparent 58%, #000 62%, #000 76%, transparent 80%)",
        }}
      />

      <motion.span
        className="absolute inset-0 block"
        initial={false}
        animate={
          tree
            ? { opacity: 0, rotate: 540, scale: 0.2, filter: "blur(6px)" }
            : { opacity: 1, rotate: 0, scale: 1, filter: "blur(0px)" }
        }
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      >
        <motion.img
          src={LOGO_DROP}
          alt=""
          draggable={false}
          className="block h-full w-full select-none object-contain"
          animate={{ y: [0, -1.5, 0], scale: [1, 1.03, 1] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.span>

      <motion.span
        className="absolute inset-0 block"
        initial={false}
        animate={
          tree
            ? { opacity: 1, rotate: 0, scale: 1.12, filter: "blur(0px)" }
            : { opacity: 0, rotate: -200, scale: 0.25, filter: "blur(6px)" }
        }
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      >
        <motion.img
          src={LOGO_TREE}
          alt=""
          draggable={false}
          className="block h-full w-full select-none object-contain"
          style={{ transformOrigin: "50% 90%" }}
          animate={{ rotate: [-1.5, 1.5, -1.5] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.span>
    </span>
  );
}

// ============================================================
// MAIN SIDEBAR
// ============================================================

export default function Sidebar({
  collapsed = false,
  onToggle,
  theme,
  onThemeToggle,
  mobileOpen = false,
  onMobileClose,
}) {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const [logoHover, setLogoHover] = useState(false);
  const [callLive, setCallLive] = useState(false);

  useEffect(() => {
    const onCallState = (event) =>
      setCallLive(!!(event.detail && event.detail.live));

    window.addEventListener("jeeva-call-state", onCallState);

    return () => {
      window.removeEventListener("jeeva-call-state", onCallState);
    };
  }, []);

  const user = useCurrentUser();

  const userInitials = getInitials(user?.name);
  const userName = user?.name || "Guest User";
  const userRole = getRoleTitle(user?.role);
  const userOrg = user?.organization || "JeevaAI";

  const displayName =
    userName.length > 16
      ? userName.substring(0, 14) + "..."
      : userName;

  const roleHome = getRoleHome(user?.role);

  // ==========================================================
  // ROLE-BASED NAVIGATION FILTER
  // ==========================================================

  const visibleNavigationGroups = navigationGroups
    .map((group) => ({
      ...group,
      items: group.items
        .filter((item) => {
          const moduleAllowed = canAccessModule(
            user?.role,
            item.module
          );

          const roleAllowed =
            !item.roles || item.roles.includes(user?.role);

          return moduleAllowed && roleAllowed;
        })
        .map((item) => ({
          ...item,
          path: item.dashboard ? roleHome : item.path,
        })),
    }))
    .filter((group) => group.items.length > 0);

  // ==========================================================
  // PROFILE MENU OUTSIDE CLICK
  // ==========================================================

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ==========================================================
  // ESCAPE KEY
  // ==========================================================

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  // ==========================================================
  // LOGOUT
  // ==========================================================

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("JeevaAI_user");
    localStorage.removeItem("JeevaAI_auth");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    window.dispatchEvent(new Event("auth-updated"));

    setMenuOpen(false);

    navigate("/login", { replace: true });
  };

  const handleNavigate = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <motion.aside
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`
        fixed inset-y-0 left-0 z-50 flex flex-col
        w-[260px] max-w-[85vw]
        border-r border-black/[0.08]
        bg-white
        dark:border-white/[0.06]
        dark:bg-[#0a0b0e]
        transition-[width,translate] duration-300 ease-out
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
        ${collapsed ? "lg:w-[72px]" : "lg:w-[260px]"}
      `}
    >
      {/* CUSTOM SCROLLBAR */}

      <style>{`
        .sidebar-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }

        .sidebar-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }

        .sidebar-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(120,120,130,0.35);
          border-radius: 9999px;
        }

        .sidebar-scrollbar {
          scrollbar-width: thin;
        }
      `}</style>

      {/* BRAND HEADER */}

      <motion.div
        layout
        className={`
          flex h-[68px] shrink-0 items-center
          border-b border-black/[0.06]
          dark:border-white/[0.06]
          ${collapsed ? "justify-center px-2" : "px-5"}
        `}
      >
        <motion.div
          layout
          className={`flex min-w-0 items-center ${
            collapsed ? "justify-center" : "gap-2.5"
          }`}
        >
          <motion.div
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => setLogoHover(true)}
            onMouseLeave={() => setLogoHover(false)}
            onFocus={() => setLogoHover(true)}
            onBlur={() => setLogoHover(false)}
            tabIndex={0}
            role="img"
            aria-label="JeevaAI"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center outline-none"
          >
            <SidebarLogo tree={logoHover || callLive} />
          </motion.div>

          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0, x: -8 }}
                animate={{ opacity: 1, width: "auto", x: 0 }}
                exit={{ opacity: 0, width: 0, x: -8 }}
                transition={{ duration: 0.25 }}
                className="min-w-0 flex-1 overflow-hidden"
              >
                <style>{'@import url("https://fonts.googleapis.com/css2?family=Elsie+Swash+Caps:wght@900&display=swap");'}</style>

                <h2
                  className="truncate pr-1 text-[22px] leading-tight text-zinc-900 dark:text-zinc-100"
                  style={{
                    fontFamily: '"Elsie Swash Caps", serif',
                    fontWeight: 900,
                  }}
                >
                  JeevaAI
                </h2>

                <p className="mt-0.5 truncate text-[10px] font-semibold tracking-[0.1em] text-zinc-500"></p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {!collapsed && (
          <motion.button
            type="button"
            onClick={onToggle}
            aria-label="Collapse sidebar"
            whileHover={{ scale: 1.12, x: -3 }}
            whileTap={{ scale: 0.9 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 17,
            }}
            className="
              ml-auto hidden h-7 w-7 shrink-0
              items-center justify-center rounded-md
              text-zinc-400 hover:bg-black/[0.05]
              hover:text-zinc-700
              dark:text-zinc-500 dark:hover:bg-white/[0.06]
              dark:hover:text-zinc-300
              lg:flex
            "
          >
            <ChevronLeft size={15} />
          </motion.button>
        )}

        <button
          type="button"
          onClick={onMobileClose}
          aria-label="Close menu"
          className="
            ml-auto flex h-9 w-9 shrink-0
            items-center justify-center rounded-md
            text-zinc-500 hover:bg-black/[0.05]
            dark:text-zinc-400 dark:hover:bg-white/[0.06]
            lg:hidden
          "
        >
          <X size={18} />
        </button>
      </motion.div>

      {/* EXPAND SIDEBAR BUTTON */}

      {collapsed && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={onToggle}
          aria-label="Expand sidebar"
          whileHover={{ scale: 1.15, x: 3 }}
          whileTap={{ scale: 0.9 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 17,
          }}
          className="
            mx-auto mt-3 flex h-7 w-7
            items-center justify-center rounded-md
            text-zinc-400 hover:bg-black/[0.05]
            hover:text-zinc-700
            dark:text-zinc-500 dark:hover:bg-white/[0.06]
            dark:hover:text-zinc-300
          "
        >
          <ChevronRight size={15} />
        </motion.button>
      )}

      {/* ROLE-BASED NAVIGATION */}

      <nav className="sidebar-scrollbar flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-5">
          {visibleNavigationGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.1 + groupIndex * 0.07,
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.15 + groupIndex * 0.07,
                  }}
                  className="
                    mb-1.5 px-3 text-[10px] font-semibold
                    tracking-[0.1em] text-zinc-400
                    dark:text-zinc-500
                  "
                >
                  {group.title}
                </motion.div>
              )}

              {collapsed && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    delay: 0.15 + groupIndex * 0.07,
                    duration: 0.3,
                  }}
                  className="
                    mx-2 mb-2 h-px
                    bg-black/[0.06] dark:bg-white/[0.06]
                  "
                />
              )}

              <div className="space-y-0.5">
                {group.items.map((item, itemIndex) => (
                  <SidebarItem
                    key={item.path || item.module}
                    item={item}
                    collapsed={collapsed}
                    index={groupIndex * 3 + itemIndex}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </nav>

      {/* USER PROFILE SECTION */}

      <motion.div
        ref={menuRef}
        layout
        className="
          relative shrink-0 border-t
          border-black/[0.06] p-2.5
          dark:border-white/[0.06]
        "
      >
        <motion.button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          className={`
            flex w-full items-center gap-2.5
            rounded-lg p-2 text-left
            hover:bg-black/[0.04]
            dark:hover:bg-white/[0.04]
            ${collapsed ? "justify-center" : ""}
          `}
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            animate={
              menuOpen
                ? { scale: [1, 1.08, 1] }
                : { scale: 1 }
            }
            transition={
              menuOpen
                ? {
                    duration: 1.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : {
                    type: "spring",
                    stiffness: 400,
                    damping: 17,
                  }
            }
            className="
              flex h-8 w-8 shrink-0 items-center justify-center
              rounded-full bg-cyan-400
              text-[11px] font-bold text-[#071318]
            "
          >
            {userInitials}
          </motion.div>

          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-[12px] font-semibold text-zinc-900 dark:text-zinc-100">
                    {displayName}
                  </p>

                  <span className="shrink-0 rounded bg-black/[0.06] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-600 dark:bg-white/[0.08] dark:text-zinc-400">
                    {userRole}
                  </span>
                </div>

                <p className="mt-0.5 truncate text-[10px] text-zinc-500">
                  {userOrg}
                </p>
              </div>

              <motion.div
                animate={{ rotate: menuOpen ? 180 : 0 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 20,
                }}
              >
                <ChevronDown
                  size={14}
                  className="shrink-0 text-zinc-400"
                />
              </motion.div>
            </>
          )}
        </motion.button>

        {/* PROFILE DROPDOWN */}

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 28,
              }}
              className={`
                absolute bottom-full z-50 mb-2
                w-[240px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl
                border border-black/[0.08]
                bg-white p-1.5
                shadow-[0_8px_30px_rgba(0,0,0,0.12)]
                dark:border-white/[0.08]
                dark:bg-[#15161a]
                dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)]
                ${collapsed ? "left-2" : "left-0"}
              `}
            >
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5"
              >
                <div
                  className="
                    flex h-8 w-8 shrink-0 items-center justify-center
                    rounded-lg border border-cyan-500/30
                    bg-cyan-500/[0.08]
                  "
                >
                  <ShieldCheck
                    size={17}
                    className="text-cyan-500 dark:text-cyan-400"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">
                    {userOrg}
                  </p>

                  <p className="text-[10px] text-zinc-500">
                    {userRole}
                  </p>
                </div>
              </motion.div>

              <div className="my-1 h-px bg-black/[0.06] dark:bg-white/[0.06]" />

              <MenuItem
                icon={UserRound}
                label="Profile"
                onClick={() => handleNavigate("/settings")}
                delay={0.08}
              />

              <MenuItem
                icon={Settings}
                label="Settings"
                onClick={() => handleNavigate("/settings")}
                delay={0.12}
              />

              <MenuItem
                icon={MessageSquare}
                label="Feedback"
                onClick={() => handleNavigate("/feedback")}
                delay={0.16}
              />

              <div
                className="
                  my-1 flex items-center justify-between rounded-lg
                  px-3 py-2 text-[13px] font-medium
                  text-zinc-700 dark:text-zinc-300
                "
              >
                <span>Theme</span>

                <ThemeToggle
                  theme={theme}
                  onToggle={onThemeToggle}
                />
              </div>

              <div className="my-1 h-px bg-black/[0.06] dark:bg-white/[0.06]" />

              <MenuItem
                icon={LogOut}
                label="Log out"
                onClick={handleLogout}
                danger
                delay={0.2}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.aside>
  );
}