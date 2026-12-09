// import React, { useCallback, useEffect, useState } from "react";
// import { LogIn, Info, ChevronRight, Loader2 } from "lucide-react";

// import settingsApi from "./api/settingsApi";
// import usersApi from "./api/usersApi";
// import { formatDateTime, timeAgo } from "./settingsUtils";

// const PAGE_SIZE = 20;

// const ACTION_TITLES = {
//   "auth.login_success": "Login Success",
//   "user.profile_updated": "Profile Updated",
//   "user.password_changed": "Password Changed",
//   "user.two_factor_enabled": "2FA Enabled",
//   "user.two_factor_disabled": "2FA Disabled",
//   "api_key.created": "API Key Created",
//   "api_key.revoked": "API Key Revoked",
//   "org.created": "Organization Created",
//   "org.updated": "Organization Updated",
//   "org.self_updated": "Organization Updated",
//   "org.suspended": "Organization Suspended",
//   "org.activated": "Organization Activated",
//   "credits.changed": "Credits Changed",
//   "integration.connected": "Integration Connected",
//   "integration.disconnected": "Integration Disconnected",
//   "webhook.created": "Webhook Created",
//   "webhook.secret_rotated": "Webhook Secret Rotated",
// };

// const humanize = (action) =>
//   (action || "event")
//     .replace(/[._]/g, " ")
//     .replace(/\b\w/g, (c) => c.toUpperCase());

// const getTitle = (action) => ACTION_TITLES[action] || humanize(action);

// const stringifyValue = (value) => {
//   if (Array.isArray(value)) return value.join(", ");
//   if (value && typeof value === "object") return JSON.stringify(value);
//   return String(value);
// };

// const buildDetails = (item) => {
//   const parts = [];

//   Object.entries(item.details || {}).forEach(([key, value]) => {
//     parts.push(`${key.replace(/_/g, " ")}: ${stringifyValue(value)}`);
//   });

//   if (item.target_type) {
//     parts.push(`Target: ${item.target_type}`);
//   }

//   return parts.join(" · ");
// };

// /**
//  * Content-only recent activity list. Used by Settings.jsx and by the
//  * stand-alone RecentActivity.jsx modal.
//  */
// export default function RecentActivityContent() {
//   const [items, setItems] = useState([]);
//   const [total, setTotal] = useState(0);

//   const [loading, setLoading] = useState(true);
//   const [loadingMore, setLoadingMore] = useState(false);
//   const [error, setError] = useState("");

//   const [expandedId, setExpandedId] = useState(null);

//   // actor_id -> email (own account always; teammates when the user is an admin)
//   const [actors, setActors] = useState({});

//   const loadPage = useCallback(async (offset) => {
//     const data = await settingsApi.getActivity({
//       limit: PAGE_SIZE,
//       offset,
//     });

//     setTotal(data.total || 0);

//     setItems((prev) =>
//       offset === 0 ? data.items || [] : [...prev, ...(data.items || [])]
//     );
//   }, []);

//   useEffect(() => {
//     let cancelled = false;

//     const init = async () => {
//       try {
//         await loadPage(0);
//       } catch (err) {
//         if (!cancelled) setError(err.message);
//       } finally {
//         if (!cancelled) setLoading(false);
//       }

//       // Resolve actor emails. Failure here is harmless.
//       try {
//         const me = await settingsApi.getProfile();
//         const map = { [me.id]: me.email };

//         try {
//           const users = await usersApi.getUsers();
//           users.forEach((user) => {
//             map[user.id] = user.email;
//           });
//         } catch {
//           // Non-admins can't list users; own events still resolve.
//         }

//         if (!cancelled) setActors(map);
//       } catch {
//         // ignore
//       }
//     };

//     init();

//     return () => {
//       cancelled = true;
//     };
//   }, [loadPage]);

//   const handleLoadMore = async () => {
//     setLoadingMore(true);

//     try {
//       await loadPage(items.length);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoadingMore(false);
//     }
//   };

//   return (
//     <div className="mx-auto max-w-[800px] px-7 py-10">

//       <div className="mb-7">
//         <h2 className="text-[26px] font-bold tracking-tight text-zinc-100">
//           Recent Activity
//         </h2>

//         <p className="mt-1 text-[14px] text-zinc-500">
//           View the latest events and actions in your organization.
//           Select an entry to see its full details.
//         </p>
//       </div>

//       <div
//         className="
//           rounded-xl
//           border border-white/[0.08]
//           bg-[#0d0d10]
//           p-4
//         "
//       >
//         {loading ? (
//           <div className="flex justify-center py-12 text-zinc-500">
//             <Loader2 size={22} className="animate-spin" />
//           </div>
//         ) : error && items.length === 0 ? (
//           <p className="px-3 py-8 text-center text-[14px] text-red-400">
//             {error}
//           </p>
//         ) : items.length === 0 ? (
//           <p className="px-3 py-12 text-center text-[14px] text-zinc-500">
//             No activity yet.
//           </p>
//         ) : (
//           items.map((item, index) => {
//             const expanded = expandedId === item.id;
//             const email = item.actor_id ? actors[item.actor_id] : null;
//             const hasDetails =
//               item.details && Object.keys(item.details).length > 0;

//             return (
//               <React.Fragment key={item.id}>
//                 <div
//                   onClick={() =>
//                     hasDetails &&
//                     setExpandedId(expanded ? null : item.id)
//                   }
//                   className={`
//                     group flex items-center gap-4
//                     rounded-lg
//                     px-3 py-5
//                     transition
//                     ${
//                       hasDetails
//                         ? "cursor-pointer bg-white/[0.02] hover:bg-white/[0.04]"
//                         : ""
//                     }
//                   `}
//                 >
//                   <div
//                     className="
//                       flex h-8 w-8 shrink-0
//                       items-center justify-center
//                       text-cyan-400
//                     "
//                   >
//                     {item.action === "auth.login_success" ? (
//                       <LogIn size={16} />
//                     ) : (
//                       <Info size={16} />
//                     )}
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <h3 className="text-[15px] font-medium text-zinc-200">
//                       {getTitle(item.action)}
//                     </h3>

//                     {email && (
//                       <p className="mt-1 truncate text-[12px] text-zinc-500">
//                         {email}
//                       </p>
//                     )}

//                     {buildDetails(item) && (
//                       <p className="mt-1 text-[12px] text-zinc-500">
//                         {buildDetails(item)}
//                       </p>
//                     )}

//                     {expanded && (
//                       <pre className="mt-3 overflow-x-auto rounded-lg bg-[#111114] p-3 text-[11px] text-zinc-400">
//                         {JSON.stringify(
//                           {
//                             action: item.action,
//                             actor_id: item.actor_id,
//                             target_type: item.target_type,
//                             target_id: item.target_id,
//                             details: item.details,
//                             created_at: item.created_at,
//                           },
//                           null,
//                           2
//                         )}
//                       </pre>
//                     )}
//                   </div>

//                   <div className="flex shrink-0 flex-col items-end">
//                     <span className="text-[12px] text-zinc-400">
//                       {formatDateTime(item.created_at)}
//                     </span>

//                     <span className="mt-1 text-[11px] text-zinc-600">
//                       {timeAgo(item.created_at)}
//                     </span>
//                   </div>

//                   {hasDetails && (
//                     <ChevronRight
//                       size={16}
//                       className={`
//                         shrink-0
//                         text-zinc-600
//                         transition
//                         group-hover:text-zinc-400
//                         ${expanded ? "rotate-90" : "group-hover:translate-x-0.5"}
//                       `}
//                     />
//                   )}
//                 </div>

//                 {index < items.length - 1 && (
//                   <div className="h-px bg-white/[0.05]" />
//                 )}
//               </React.Fragment>
//             );
//           })
//         )}

//         {!loading && items.length > 0 && (
//           <>
//             <div className="mt-2 h-px bg-white/[0.07]" />

//             <div className="flex items-center justify-between px-3 pt-5">
//               <p className="text-[12px] text-zinc-500">
//                 Showing {items.length} of {total} event
//                 {total !== 1 ? "s" : ""}
//               </p>

//               {items.length < total && (
//                 <button
//                   type="button"
//                   onClick={handleLoadMore}
//                   disabled={loadingMore}
//                   className="
//                     flex items-center gap-2
//                     text-[12px]
//                     font-semibold
//                     text-cyan-400
//                     hover:text-cyan-300
//                     disabled:opacity-60
//                   "
//                 >
//                   {loadingMore && (
//                     <Loader2 size={13} className="animate-spin" />
//                   )}
//                   Load more
//                 </button>
//               )}
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }




import React, { useCallback, useEffect, useState } from "react";
import { LogIn, Info, ChevronRight, Loader2 } from "lucide-react";

import settingsApi from "./api/settingsApi";
import usersApi from "./api/usersApi";
import { formatDateTime, timeAgo } from "./settingsUtils";

const PAGE_SIZE = 20;

const ACTION_TITLES = {
  "auth.login_success": "Login Success",
  "user.profile_updated": "Profile Updated",
  "user.password_changed": "Password Changed",
  "user.two_factor_enabled": "2FA Enabled",
  "user.two_factor_disabled": "2FA Disabled",
  "api_key.created": "API Key Created",
  "api_key.revoked": "API Key Revoked",
  "org.created": "Organization Created",
  "org.updated": "Organization Updated",
  "org.self_updated": "Organization Updated",
  "org.suspended": "Organization Suspended",
  "org.activated": "Organization Activated",
  "credits.changed": "Credits Changed",
  "integration.connected": "Integration Connected",
  "integration.disconnected": "Integration Disconnected",
  "webhook.created": "Webhook Created",
  "webhook.secret_rotated": "Webhook Secret Rotated",
};

const humanize = (action) =>
  (action || "event")
    .replace(/[._]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

const getTitle = (action) => ACTION_TITLES[action] || humanize(action);

const stringifyValue = (value) => {
  if (Array.isArray(value)) return value.join(", ");
  if (value && typeof value === "object") return JSON.stringify(value);
  return String(value);
};

const buildDetails = (item) => {
  const parts = [];

  Object.entries(item.details || {}).forEach(([key, value]) => {
    parts.push(`${key.replace(/_/g, " ")}: ${stringifyValue(value)}`);
  });

  if (item.target_type) {
    parts.push(`Target: ${item.target_type}`);
  }

  return parts.join(" · ");
};

/**
 * Content-only recent activity list. Used by Settings.jsx and by the
 * stand-alone RecentActivity.jsx modal.
 */
export default function RecentActivityContent() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const [expandedId, setExpandedId] = useState(null);

  // actor_id -> email (own account always; teammates when the user is an admin)
  const [actors, setActors] = useState({});

  const loadPage = useCallback(async (offset) => {
    const data = await settingsApi.getActivity({
      limit: PAGE_SIZE,
      offset,
    });

    setTotal(data.total || 0);

    setItems((prev) =>
      offset === 0 ? data.items || [] : [...prev, ...(data.items || [])]
    );
  }, []);

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      try {
        await loadPage(0);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }

      // Resolve actor emails. Failure here is harmless.
      try {
        const me = await settingsApi.getProfile();
        const map = { [me.id]: me.email };

        try {
          const users = await usersApi.getUsers();
          users.forEach((user) => {
            map[user.id] = user.email;
          });
        } catch {
          // Non-admins can't list users; own events still resolve.
        }

        if (!cancelled) setActors(map);
      } catch {
        // ignore
      }
    };

    init();

    return () => {
      cancelled = true;
    };
  }, [loadPage]);

  const handleLoadMore = async () => {
    setLoadingMore(true);

    try {
      await loadPage(items.length);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="mx-auto max-w-[800px] px-4 py-6 sm:px-7 sm:py-10">

      <div className="mb-7">
        <h2 className="text-[22px] font-bold tracking-tight sm:text-[26px] text-zinc-100">
          Recent Activity
        </h2>

        <p className="mt-1 text-[14px] text-zinc-500">
          View the latest events and actions in your organization.
          Select an entry to see its full details.
        </p>
      </div>

      <div
        className="
          rounded-xl
          border border-white/[0.08]
          bg-[#0d0d10]
          p-4
        "
      >
        {loading ? (
          <div className="flex justify-center py-12 text-zinc-500">
            <Loader2 size={22} className="animate-spin" />
          </div>
        ) : error && items.length === 0 ? (
          <p className="px-3 py-8 text-center text-[14px] text-red-400">
            {error}
          </p>
        ) : items.length === 0 ? (
          <p className="px-3 py-12 text-center text-[14px] text-zinc-500">
            No activity yet.
          </p>
        ) : (
          items.map((item, index) => {
            const expanded = expandedId === item.id;
            const email = item.actor_id ? actors[item.actor_id] : null;
            const hasDetails =
              item.details && Object.keys(item.details).length > 0;

            return (
              <React.Fragment key={item.id}>
                <div
                  onClick={() =>
                    hasDetails &&
                    setExpandedId(expanded ? null : item.id)
                  }
                  className={`
                    group flex items-center gap-3 rounded-lg px-3 py-4 sm:gap-4 sm:py-5
                    transition
                    ${
                      hasDetails
                        ? "cursor-pointer bg-white/[0.02] hover:bg-white/[0.04]"
                        : ""
                    }
                  `}
                >
                  <div
                    className="
                      flex h-8 w-8 shrink-0
                      items-center justify-center
                      text-cyan-400
                    "
                  >
                    {item.action === "auth.login_success" ? (
                      <LogIn size={16} />
                    ) : (
                      <Info size={16} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[15px] font-medium text-zinc-200">
                      {getTitle(item.action)} </h3> <p className="mt-1 text-[11px] text-zinc-600 sm:hidden"> {formatDateTime(item.created_at)} · {timeAgo(item.created_at)} </p>

                    {email && (
                      <p className="mt-1 truncate text-[12px] text-zinc-500">
                        {email}
                      </p>
                    )}

                    {buildDetails(item) && (
                      <p className="mt-1 text-[12px] text-zinc-500">
                        {buildDetails(item)}
                      </p>
                    )}

                    {expanded && (
                      <pre className="mt-3 overflow-x-auto rounded-lg bg-[#111114] p-3 text-[11px] text-zinc-400">
                        {JSON.stringify(
                          {
                            action: item.action,
                            actor_id: item.actor_id,
                            target_type: item.target_type,
                            target_id: item.target_id,
                            details: item.details,
                            created_at: item.created_at,
                          },
                          null,
                          2
                        )}
                      </pre>
                    )}
                  </div>

                  <div className="hidden shrink-0 flex-col items-end sm:flex">
                    <span className="text-[12px] text-zinc-400">
                      {formatDateTime(item.created_at)}
                    </span>

                    <span className="mt-1 text-[11px] text-zinc-600">
                      {timeAgo(item.created_at)}
                    </span>
                  </div>

                  {hasDetails && (
                    <ChevronRight
                      size={16}
                      className={`
                        shrink-0
                        text-zinc-600
                        transition
                        group-hover:text-zinc-400
                        ${expanded ? "rotate-90" : "group-hover:translate-x-0.5"}
                      `}
                    />
                  )}
                </div>

                {index < items.length - 1 && (
                  <div className="h-px bg-white/[0.05]" />
                )}
              </React.Fragment>
            );
          })
        )}

        {!loading && items.length > 0 && (
          <>
            <div className="mt-2 h-px bg-white/[0.07]" />

            <div className="flex items-center justify-between px-3 pt-5">
              <p className="text-[12px] text-zinc-500">
                Showing {items.length} of {total} event
                {total !== 1 ? "s" : ""}
              </p>

              {items.length < total && (
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="
                    flex items-center gap-2
                    text-[12px]
                    font-semibold
                    text-cyan-400
                    hover:text-cyan-300
                    disabled:opacity-60
                  "
                >
                  {loadingMore && (
                    <Loader2 size={13} className="animate-spin" />
                  )}
                  Load more
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}