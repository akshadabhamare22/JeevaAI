// import React from "react";
// import { NavLink } from "react-router-dom";
// import {
//   Building2,
//   Activity,
//   UserRound,
//   LockKeyhole,
//   KeyRound,
//   UsersRound,
//   X,
// } from "lucide-react";

// import RecentActivityContent from "./RecentActivityContent";

// export default function RecentActivity() {
//   const settingsItems = [
//   {
//     label: "Organization",
//     icon: Building2,
//     path: "/settings/general",
//   },
//   {
//     label: "Recent Activity",
//     icon: Activity,
//     path: "/settings/recent-activity",
//   },
//   {
//     label: "Profile",
//     icon: UserRound,
//     path: "/settings/profile",
//   },
//   {
//     label: "Security",
//     icon: LockKeyhole,
//     path: "/settings/security",
//   },
//   {
//     label: "API Keys",
//     icon: KeyRound,
//     path: "/settings/api-keys",
//   },
//   {
//     label: "Users",
//     icon: UsersRound,
//     path: "/settings/users",
//   },
// ];

//   return (
//     <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]">
//       <div
//         className="
//           relative flex h-[calc(100vh-120px)] w-full max-w-[1100px]
//           overflow-hidden rounded-xl
//           border border-white/[0.08]
//           bg-[#0b0b0e]
//           text-zinc-100
//           shadow-2xl
//         "
//       >
//         {/* =====================================================
//             CLOSE BUTTON
//         ===================================================== */}

//         <button
//           type="button"
//           onClick={() => window.history.back()}
//           className="
//             absolute right-5 top-5 z-30
//             flex h-8 w-8 items-center justify-center
//             rounded-lg
//             text-zinc-500
//             transition
//             hover:bg-white/[0.06]
//             hover:text-zinc-200
//           "
//         >
//           <X size={20} />
//         </button>

//         {/* =====================================================
//             LEFT SETTINGS SIDEBAR
//         ===================================================== */}

//         <aside className="w-[240px] shrink-0 border-r border-white/[0.07] bg-[#101012]">
//           {/* Header */}

//           <div className="border-b border-white/[0.07] px-4 py-4">
//             <div className="flex items-center gap-2">
//               <h1 className="text-[18px] font-bold text-zinc-100">
//                 Settings
//               </h1>

//               <span
//                 className="
//                   flex h-4 w-4 items-center justify-center
//                   rounded-full border border-zinc-600
//                   text-[10px] text-zinc-500
//                 "
//               >
//                 i
//               </span>
//             </div>
//           </div>

//           {/* Settings Navigation */}

//           <nav className="py-2">
//            {settingsItems.map((item) => {
//             const Icon = item.icon;

//             return (
//                 <NavLink
//                 key={item.label}
//                 to={item.path}
//                 className={({ isActive }) => `
//                     relative flex w-full items-center gap-3
//                     px-5 py-3
//                     text-left text-[14px]
//                     transition
//                     ${
//                         isActive
//                             ? "bg-white/[0.05] text-zinc-100"
//                             : "text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200"
//                     }
//                 `}
//             >
//       {({ isActive }) => (
//         <>
//           {isActive && (
//             <span className="absolute left-0 top-0 h-full w-[2px] bg-cyan-400" />
//           )}

//           <Icon size={17} />

//           <span>{item.label}</span>
//         </>
//       )}
//     </NavLink>
//   );
// })}
//           </nav>
//         </aside>

//         {/* =====================================================
//             MAIN CONTENT
//         ===================================================== */}

//         <section className="min-w-0 flex-1 overflow-y-auto">
//           <RecentActivityContent />
//         </section>
//       </div>
//     </div>
//   );
// }




import React from "react";
import { NavLink } from "react-router-dom";
import {
  Building2,
  Activity,
  UserRound,
  LockKeyhole,
  KeyRound,
  UsersRound,
  X,
} from "lucide-react";

import RecentActivityContent from "./RecentActivityContent";

export default function RecentActivity() {
  const settingsItems = [
  {
    label: "Organization",
    icon: Building2,
    path: "/settings/general",
  },
  {
    label: "Recent Activity",
    icon: Activity,
    path: "/settings/recent-activity",
  },
  {
    label: "Profile",
    icon: UserRound,
    path: "/settings/profile",
  },
  {
    label: "Security",
    icon: LockKeyhole,
    path: "/settings/security",
  },
  {
    label: "API Keys",
    icon: KeyRound,
    path: "/settings/api-keys",
  },
  {
    label: "Users",
    icon: UsersRound,
    path: "/settings/users",
  },
];

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]">
      <div
        className="
          relative flex h-[calc(100vh-120px)] w-full max-w-[1100px]
          overflow-hidden rounded-xl
          border border-white/[0.08]
          bg-[#0b0b0e]
          text-zinc-100
          shadow-2xl
        "
      >
        {/* =====================================================
            CLOSE BUTTON
        ===================================================== */}

        <button
          type="button"
          onClick={() => window.history.back()}
          className="
            absolute right-5 top-5 z-30
            flex h-8 w-8 items-center justify-center
            rounded-lg
            text-zinc-500
            transition
            hover:bg-white/[0.06]
            hover:text-zinc-200
          "
        >
          <X size={20} />
        </button>

        {/* =====================================================
            LEFT SETTINGS SIDEBAR
        ===================================================== */}

        <aside className="w-[240px] shrink-0 border-r border-white/[0.07] bg-[#101012]">
          {/* Header */}

          <div className="border-b border-white/[0.07] px-4 py-4">
            <div className="flex items-center gap-2">
              <h1 className="text-[18px] font-bold text-zinc-100">
                Settings
              </h1>

              <span
                className="
                  flex h-4 w-4 items-center justify-center
                  rounded-full border border-zinc-600
                  text-[10px] text-zinc-500
                "
              >
                i
              </span>
            </div>
          </div>

          {/* Settings Navigation */}

          <nav className="py-2">
           {settingsItems.map((item) => {
            const Icon = item.icon;

            return (
                <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) => `
                    relative flex w-full items-center gap-3
                    px-5 py-3
                    text-left text-[14px]
                    transition
                    ${
                        isActive
                            ? "bg-white/[0.05] text-zinc-100"
                            : "text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200"
                    }
                `}
            >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 top-0 h-full w-[2px] bg-cyan-400" />
          )}

          <Icon size={17} />

          <span>{item.label}</span>
        </>
      )}
    </NavLink>
  );
})}
          </nav>
        </aside>

        {/* =====================================================
            MAIN CONTENT
        ===================================================== */}

        <section className="min-w-0 flex-1 overflow-y-auto">
          <RecentActivityContent />
        </section>
      </div>
    </div>
  );
}