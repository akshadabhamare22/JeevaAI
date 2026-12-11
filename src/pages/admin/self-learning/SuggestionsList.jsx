


// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import {
//   Brain,
//   Loader2,
//   RefreshCw,
//   AlertCircle,
//   X,
//   ChevronRight,
//   Inbox,
// } from "lucide-react";

// import config from "../../../config/Config";
// import { kbAuthHeaders } from "../knowledgebase/hooks/kbAuth";
// import useSnackbar from "../knowledgebase/hooks/useSnackbar";

// import {
//   categoryTypeLabel,
//   extractItems,
//   formatDateTime,
//   getCategory,
//   getLearningError,
//   getSuggestionId,
//   normalizeStatus,
//   statusBadgeClass,
//   statusLabel,
// } from "./learningUtils";

// // ============================================================
// // SELF LEARNING DASHBOARD
// //
// // GET /learning/suggestions  -> knowledge + technical suggestions
// //
// // Tabs:
// //   Pending / Approved / Rejected  -> knowledge gap, knowledge correction,
// //                                     behavior improvement
// //   Feedback history               -> all feedback, incl. "no learning needed"
// // ============================================================

// const TABS = ["Pending", "Approved", "Rejected", "Feedback history"];

// const GREEN = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
// const AMBER = "bg-amber-500/10 text-amber-600 dark:text-amber-400";

// const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

// // One table row, built from a suggestion and/or a feedback record
// const buildRow = (suggestion, feedback) => {
//   const source = suggestion || feedback;
//   const category = getCategory(suggestion || feedback);

//   let title = "--";
//   let subtitle = "";

//   if (suggestion) {
//     title = suggestion.question || suggestion.issue || "--";
//   } else {
//     const text = String(
//       feedback?.feedback || feedback?.comment || feedback?.text || ""
//     ).trim();
//     const stars = Number(feedback?.rating) || 0;

//     title = [stars ? plural(stars, "star") : "", text || "Feedback"]
//       .filter(Boolean)
//       .join(" • ");

//     subtitle =
//       category === "none"
//         ? "Feedback retained for analytics. No admin action needed."
//         : feedback?.reason || feedback?.reasoning || "";
//   }

//   let statusText;
//   let statusClass;

//   if (category === "none") {
//     statusText = "Resolved";
//     statusClass = GREEN;
//   } else if (category === "unknown") {
//     statusText = "Analyzing";
//     statusClass = AMBER;
//   } else if (category === "technical") {
//     const resolved = suggestion && normalizeStatus(suggestion.status) !== "pending";
//     statusText = resolved ? "Resolved" : "Open";
//     statusClass = resolved ? GREEN : AMBER;
//   } else {
//     statusText = suggestion ? statusLabel(suggestion.status) : "Pending";
//     statusClass = statusBadgeClass(suggestion ? suggestion.status : "pending");
//   }

//   return {
//     key: `${suggestion ? "s" : "f"}-${getSuggestionId(source) || feedback?.id || Math.random()}`,
//     suggestionId: suggestion ? getSuggestionId(suggestion) : "",
//     category,
//     status: suggestion ? normalizeStatus(suggestion.status) : "pending",
//     title,
//     subtitle,
//     typeText: categoryTypeLabel(source),
//     createdAt: formatDateTime(suggestion?.created_at || feedback?.created_at),
//     statusText,
//     statusClass,
//   };
// };

// export default function SuggestionsList() {
//   const navigate = useNavigate();
//   const { snackbar } = useSnackbar();

//   const [suggestions, setSuggestions] = useState([]);
//   const [feedbackList] = useState(null); // no GET feedback endpoint (405), history uses suggestions
//   const [activeTab, setActiveTab] = useState("Pending");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchData = useCallback(async (silent = false) => {
//     if (!silent) {
//       setLoading(true);
//       setError("");
//     }

//     const options = { headers: { Accept: "*/*", ...kbAuthHeaders() } };

//     const [suggestionResult] = await Promise.allSettled([
//       axios.get(`${config.BASE_URL}/learning/suggestions`, options),
//     ]);

//     if (suggestionResult.status === "fulfilled") {
//       setSuggestions(extractItems(suggestionResult.value.data));
//     } else if (!silent) {
//       setError(getLearningError(suggestionResult.reason));
//     }


//     setLoading(false);
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // New feedback is analyzed in the background, so pick up new
//   // suggestions automatically (every 8s, and when the tab is focused).
//   useEffect(() => {
//     const refresh = () => {
//       if (document.visibilityState === "visible") fetchData(true);
//     };

//     const timer = setInterval(refresh, 8000);
//     window.addEventListener("focus", refresh);

//     return () => {
//       clearInterval(timer);
//       window.removeEventListener("focus", refresh);
//     };
//   }, [fetchData]);

//   const { rows, cards, counts } = useMemo(() => {
//     const suggestionRows = suggestions.map((item) => buildRow(item, null));

//     const knowledge = suggestionRows.filter((r) => r.category === "knowledge");

//     // History = every feedback record. Without the feedback endpoint,
//     // fall back to the suggestions that exist.
//     let history;

//     if (feedbackList) {
//       const byFeedbackId = {};
//       suggestions.forEach((item) => {
//         if (item.feedback_id) byFeedbackId[String(item.feedback_id)] = item;
//       });

//       history = feedbackList.map((item) =>
//         buildRow(byFeedbackId[String(item.id)] || null, item)
//       );
//     } else {
//       history = suggestionRows;
//     }

//     const count = (list, status) =>
//       list.filter((r) => r.status === status).length;

//     return {
//       rows: {
//         Pending: knowledge.filter((r) => r.status === "pending"),
//         Approved: knowledge.filter((r) => r.status === "approved"),
//         Rejected: knowledge.filter((r) => r.status === "rejected"),
//         "Feedback history": history,
//       },
//       counts: {
//         Pending: count(knowledge, "pending"),
//         Approved: count(knowledge, "approved"),
//         Rejected: count(knowledge, "rejected"),
//         "Feedback history": history.length,
//       },
//       cards: {
//         total: history.length,
//         none: history.filter((r) => r.category === "none").length,
//         pending: count(knowledge, "pending"),
//         approved: count(knowledge, "approved"),
//       },
//     };
//   }, [suggestions, feedbackList]);

//   const visible = rows[activeTab] || [];

//   const statCards = [
//     { label: "Total feedback", value: cards.total, color: "" },
//     {
//       label: "No learning needed",
//       value: cards.none,
//       color: "text-emerald-600 dark:text-emerald-400",
//     },
//     {
//       label: "Pending knowledge",
//       value: cards.pending,
//       color: "text-amber-600 dark:text-amber-400",
//     },
//     {
//       label: "Approved",
//       value: cards.approved,
//       color: "text-cyan-600 dark:text-cyan-400",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100">
//       {snackbar}

//       <main className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6 lg:p-7">
//         {/* HEADER */}

//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-2xl font-semibold">Self Learning</h1>
//             <p className="mt-1 text-xs text-zinc-500">
//               Review AI learning suggestions generated from call feedback
//             </p>
//           </div>

//           <button
//             onClick={() => fetchData()}
//             disabled={loading}
//             className="flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 text-sm disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#101012]"
//           >
//             <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
//             Refresh
//           </button>
//         </div>

//         {/* ERROR */}

//         {error && (
//           <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-600 dark:text-red-400">
//             <AlertCircle size={16} className="mt-0.5 shrink-0" />
//             <p className="flex-1">{error}</p>
//             <button onClick={() => setError("")}>
//               <X size={15} />
//             </button>
//           </div>
//         )}

//         {/* SUMMARY CARDS */}

//         <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
//           {statCards.map((card) => (
//             <div
//               key={card.label}
//               className="rounded-2xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#101012]"
//             >
//               <p className="text-[12px] text-zinc-500">{card.label}</p>
//               <p className={`mt-3 text-3xl font-semibold ${card.color}`}>
//                 {card.value}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* TABS */}

//         <div className="flex flex-wrap gap-2">
//           {TABS.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`flex h-9 items-center gap-2 rounded-lg border px-4 text-[13px] font-medium transition ${
//                 activeTab === tab
//                   ? "border-cyan-500/30 bg-cyan-500/[0.06] text-cyan-600 dark:text-cyan-400"
//                   : "border-black/[0.08] bg-white text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//               }`}
//             >
//               {tab}
//               {tab !== "Feedback history" && (
//                 <span className="rounded-md bg-black/[0.05] px-1.5 py-0.5 text-[10px] dark:bg-white/[0.08]">
//                   {counts[tab]}
//                 </span>
//               )}
//             </button>
//           ))}
//         </div>

//         {/* TABLE */}

//         <section className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//           <div className="overflow-x-auto">
//             <div className="min-w-[950px]">
//               <div className="grid grid-cols-[3fr_1.4fr_1fr_1.4fr_40px] border-b border-black/[0.06] px-5 py-3 dark:border-white/[0.06]">
//                 {["Question / Issue", "Type", "Status", "Date & Time", ""].map(
//                   (heading, index) => (
//                     <span
//                       key={`${heading}-${index}`}
//                       className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500"
//                     >
//                       {heading}
//                     </span>
//                   )
//                 )}
//               </div>

//               {loading ? (
//                 <div className="flex items-center justify-center gap-2 py-24 text-sm text-zinc-500">
//                   <Loader2 size={18} className="animate-spin" />
//                   Loading suggestions...
//                 </div>
//               ) : visible.length === 0 ? (
//                 <div className="py-24 text-center">
//                   <Inbox
//                     size={36}
//                     className="mx-auto text-zinc-300 dark:text-zinc-600"
//                   />
//                   <p className="mt-4 text-[13px] text-zinc-500">
//                     No {activeTab.toLowerCase()} items
//                   </p>
//                   <p className="mt-1 text-xs text-zinc-400">
//                     Submit feedback on a completed call to generate one
//                   </p>
//                 </div>
//               ) : (
//                 visible.map((row) => {
//                   const clickable = Boolean(row.suggestionId);
//                   const open = () =>
//                     navigate(`/self-learning/${row.suggestionId}`);

//                   return (
//                     <div
//                       key={row.key}
//                       role={clickable ? "button" : undefined}
//                       tabIndex={clickable ? 0 : undefined}
//                       onClick={clickable ? open : undefined}
//                       onKeyDown={
//                         clickable
//                           ? (event) => {
//                               if (event.key === "Enter") open();
//                             }
//                           : undefined
//                       }
//                       className={`grid w-full grid-cols-[3fr_1.4fr_1fr_1.4fr_40px] items-center border-b border-black/[0.04] px-5 py-4 text-left transition last:border-0 dark:border-white/[0.04] ${
//                         clickable
//                           ? "cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
//                           : ""
//                       }`}
//                     >
//                       <span className="flex min-w-0 items-start gap-3 pr-4">
//                         {row.category === "knowledge" && (
//                           <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
//                             <Brain size={15} />
//                           </span>
//                         )}
//                         <span className="min-w-0">
//                           <span className="block truncate text-[13px] font-medium">
//                             {row.title}
//                           </span>
//                           {row.subtitle && (
//                             <span className="mt-1 block text-[12px] text-zinc-500">
//                               {row.subtitle}
//                             </span>
//                           )}
//                         </span>
//                       </span>

//                       <span className="pr-3 text-[12px] text-zinc-600 dark:text-zinc-300">
//                         {row.typeText}
//                       </span>

//                       <span>
//                         <span
//                           className={`rounded-md px-2 py-1 text-[10px] font-semibold ${row.statusClass}`}
//                         >
//                           {row.statusText}
//                         </span>
//                       </span>

//                       <span className="pr-3 text-[12px] text-zinc-600 dark:text-zinc-300">
//                         {row.createdAt}
//                       </span>

//                       {clickable ? (
//                         <ChevronRight size={16} className="text-zinc-400" />
//                       ) : (
//                         <span />
//                       )}
//                     </div>
//                   );
//                 })
//               )}
//             </div>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }





// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   Brain,
//   Loader2,
//   RefreshCw,
//   AlertCircle,
//   X,
//   ChevronRight,
//   Inbox,
// } from "lucide-react";

// import config from "../../../config/Config";
// import { kbAuthHeaders } from "../knowledgebase/hooks/kbAuth";
// import useSnackbar from "../knowledgebase/hooks/useSnackbar";

// import {
//   categoryTypeLabel,
//   extractItems,
//   formatDateTime,
//   getCategory,
//   getLearningError,
//   getMovedIds,
//   getSuggestionId,
//   isReviewOnly,
//   normalizeStatus,
//   statusBadgeClass,
//   statusLabel,
// } from "./learningUtils";

// // ============================================================
// // SELF LEARNING DASHBOARD
// //
// // GET /learning/suggestions  -> knowledge + technical suggestions
// //
// // Tabs:
// //   Pending / Approved / Rejected  -> knowledge gap, knowledge correction,
// //                                     behavior improvement
// //   Feedback history               -> all feedback, incl. "no learning needed"
// // ============================================================

// const TABS = ["Pending", "Approved", "Rejected", "Feedback history"];

// const GREEN = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
// const AMBER = "bg-amber-500/10 text-amber-600 dark:text-amber-400";

// const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

// // One table row, built from a suggestion and/or a feedback record
// const buildRow = (suggestion, feedback, movedIds) => {
//   const source = suggestion || feedback;
//   const category = getCategory(suggestion || feedback);

//   // Behavior improvement / no learning needed: moved to history by the admin
//   const moved = Boolean(
//     suggestion &&
//       isReviewOnly(suggestion) &&
//       movedIds &&
//       movedIds.has(String(getSuggestionId(suggestion)))
//   );

//   let title = "--";
//   let subtitle = "";

//   if (suggestion) {
//     title = suggestion.question || suggestion.issue || "--";
//   } else {
//     const text = String(
//       feedback?.feedback || feedback?.comment || feedback?.text || ""
//     ).trim();
//     const stars = Number(feedback?.rating) || 0;

//     title = [stars ? plural(stars, "star") : "", text || "Feedback"]
//       .filter(Boolean)
//       .join(" • ");

//     subtitle =
//       category === "none"
//         ? "Feedback retained for analytics. No admin action needed."
//         : feedback?.reason || feedback?.reasoning || "";
//   }

//   let statusText;
//   let statusClass;

//   if (moved) {
//     statusText = "Resolved";
//     statusClass = GREEN;
//   } else if (category === "none") {
//     statusText = suggestion ? statusLabel(suggestion.status) : "Resolved";
//     statusClass = suggestion
//       ? statusBadgeClass(suggestion.status)
//       : GREEN;
//   } else if (category === "unknown") {
//     statusText = "Analyzing";
//     statusClass = AMBER;
//   } else if (category === "technical") {
//     const resolved = suggestion && normalizeStatus(suggestion.status) !== "pending";
//     statusText = resolved ? "Resolved" : "Open";
//     statusClass = resolved ? GREEN : AMBER;
//   } else {
//     statusText = suggestion ? statusLabel(suggestion.status) : "Pending";
//     statusClass = statusBadgeClass(suggestion ? suggestion.status : "pending");
//   }

//   return {
//     key: `${suggestion ? "s" : "f"}-${getSuggestionId(source) || feedback?.id || Math.random()}`,
//     suggestionId: suggestion ? getSuggestionId(suggestion) : "",
//     category,
//     status: moved
//       ? "moved"
//       : suggestion
//       ? normalizeStatus(suggestion.status)
//       : "pending",
//     title,
//     subtitle,
//     typeText: categoryTypeLabel(source),
//     createdAt: formatDateTime(suggestion?.created_at || feedback?.created_at),
//     statusText,
//     statusClass,
//   };
// };

// export default function SuggestionsList() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { snackbar } = useSnackbar();

//   // Items the admin moved to Feedback history (read again every time this page opens)
//   const [movedIds] = useState(() => new Set(getMovedIds()));

//   const [suggestions, setSuggestions] = useState([]);
//   const [feedbackList] = useState(null); // no GET feedback endpoint (405), history uses suggestions
//   const [activeTab, setActiveTab] = useState(
//     TABS.includes(location.state?.tab) ? location.state.tab : "Pending"
//   );
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchData = useCallback(async (silent = false) => {
//     if (!silent) {
//       setLoading(true);
//       setError("");
//     }

//     const options = { headers: { Accept: "*/*", ...kbAuthHeaders() } };

//     const [suggestionResult] = await Promise.allSettled([
//       axios.get(`${config.BASE_URL}/learning/suggestions`, options),
//     ]);

//     if (suggestionResult.status === "fulfilled") {
//       setSuggestions(extractItems(suggestionResult.value.data));
//     } else if (!silent) {
//       setError(getLearningError(suggestionResult.reason));
//     }


//     setLoading(false);
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // New feedback is analyzed in the background, so pick up new
//   // suggestions automatically (every 8s, and when the tab is focused).
//   useEffect(() => {
//     const refresh = () => {
//       if (document.visibilityState === "visible") fetchData(true);
//     };

//     const timer = setInterval(refresh, 8000);
//     window.addEventListener("focus", refresh);

//     return () => {
//       clearInterval(timer);
//       window.removeEventListener("focus", refresh);
//     };
//   }, [fetchData]);

//   const { rows, cards, counts } = useMemo(() => {
//     const suggestionRows = suggestions.map((item) =>
//       buildRow(item, null, movedIds)
//     );

//     const knowledge = suggestionRows.filter((r) => r.category === "knowledge");

//     // Pending also lists behavior improvement + no learning needed
//     // until the admin moves them to Feedback history.
//     const reviewable = suggestionRows.filter(
//       (r) => r.category === "knowledge" || r.category === "none"
//     );

//     // History = every feedback record. Without the feedback endpoint,
//     // fall back to the suggestions that exist.
//     let history;

//     if (feedbackList) {
//       const byFeedbackId = {};
//       suggestions.forEach((item) => {
//         if (item.feedback_id) byFeedbackId[String(item.feedback_id)] = item;
//       });

//       history = feedbackList.map((item) =>
//         buildRow(byFeedbackId[String(item.id)] || null, item)
//       );
//     } else {
//       history = suggestionRows;
//     }

//     const count = (list, status) =>
//       list.filter((r) => r.status === status).length;

//     return {
//       rows: {
//         Pending: reviewable.filter((r) => r.status === "pending"),
//         Approved: knowledge.filter((r) => r.status === "approved"),
//         Rejected: knowledge.filter((r) => r.status === "rejected"),
//         "Feedback history": history,
//       },
//       counts: {
//         Pending: count(reviewable, "pending"),
//         Approved: count(knowledge, "approved"),
//         Rejected: count(knowledge, "rejected"),
//         "Feedback history": history.length,
//       },
//       cards: {
//         total: history.length,
//         none: history.filter((r) => r.category === "none").length,
//         pending: count(reviewable, "pending"),
//         approved: count(knowledge, "approved"),
//       },
//     };
//   }, [suggestions, feedbackList, movedIds]);

//   const visible = rows[activeTab] || [];

//   const statCards = [
//     { label: "Total feedback", value: cards.total, color: "" },
//     {
//       label: "No learning needed",
//       value: cards.none,
//       color: "text-emerald-600 dark:text-emerald-400",
//     },
//     {
//       label: "Pending knowledge",
//       value: cards.pending,
//       color: "text-amber-600 dark:text-amber-400",
//     },
//     {
//       label: "Approved",
//       value: cards.approved,
//       color: "text-cyan-600 dark:text-cyan-400",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100">
//       {snackbar}

//       <main className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6 lg:p-7">
//         {/* HEADER */}

//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-2xl font-semibold">Self Learning</h1>
//             <p className="mt-1 text-xs text-zinc-500">
//               Review AI learning suggestions generated from call feedback
//             </p>
//           </div>

//           <button
//             onClick={() => fetchData()}
//             disabled={loading}
//             className="flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 text-sm disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#101012]"
//           >
//             <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
//             Refresh
//           </button>
//         </div>

//         {/* ERROR */}

//         {error && (
//           <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-600 dark:text-red-400">
//             <AlertCircle size={16} className="mt-0.5 shrink-0" />
//             <p className="flex-1">{error}</p>
//             <button onClick={() => setError("")}>
//               <X size={15} />
//             </button>
//           </div>
//         )}

//         {/* SUMMARY CARDS */}

//         <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
//           {statCards.map((card) => (
//             <div
//               key={card.label}
//               className="rounded-2xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#101012]"
//             >
//               <p className="text-[12px] text-zinc-500">{card.label}</p>
//               <p className={`mt-3 text-3xl font-semibold ${card.color}`}>
//                 {card.value}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* TABS */}

//         <div className="flex flex-wrap gap-2">
//           {TABS.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`flex h-9 items-center gap-2 rounded-lg border px-4 text-[13px] font-medium transition ${
//                 activeTab === tab
//                   ? "border-cyan-500/30 bg-cyan-500/[0.06] text-cyan-600 dark:text-cyan-400"
//                   : "border-black/[0.08] bg-white text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
//               }`}
//             >
//               {tab}
//               {tab !== "Feedback history" && (
//                 <span className="rounded-md bg-black/[0.05] px-1.5 py-0.5 text-[10px] dark:bg-white/[0.08]">
//                   {counts[tab]}
//                 </span>
//               )}
//             </button>
//           ))}
//         </div>

//         {/* TABLE */}

//         <section className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
//           <div className="overflow-x-auto">
//             <div className="min-w-[950px]">
//               <div className="grid grid-cols-[3fr_1.4fr_1fr_1.4fr_40px] border-b border-black/[0.06] px-5 py-3 dark:border-white/[0.06]">
//                 {["Question / Issue", "Type", "Status", "Date & Time", ""].map(
//                   (heading, index) => (
//                     <span
//                       key={`${heading}-${index}`}
//                       className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500"
//                     >
//                       {heading}
//                     </span>
//                   )
//                 )}
//               </div>

//               {loading ? (
//                 <div className="flex items-center justify-center gap-2 py-24 text-sm text-zinc-500">
//                   <Loader2 size={18} className="animate-spin" />
//                   Loading suggestions...
//                 </div>
//               ) : visible.length === 0 ? (
//                 <div className="py-24 text-center">
//                   <Inbox
//                     size={36}
//                     className="mx-auto text-zinc-300 dark:text-zinc-600"
//                   />
//                   <p className="mt-4 text-[13px] text-zinc-500">
//                     No {activeTab.toLowerCase()} items
//                   </p>
//                   <p className="mt-1 text-xs text-zinc-400">
//                     Submit feedback on a completed call to generate one
//                   </p>
//                 </div>
//               ) : (
//                 visible.map((row) => {
//                   const clickable = Boolean(row.suggestionId);
//                   const open = () =>
//                     navigate(`/self-learning/${row.suggestionId}`);

//                   return (
//                     <div
//                       key={row.key}
//                       role={clickable ? "button" : undefined}
//                       tabIndex={clickable ? 0 : undefined}
//                       onClick={clickable ? open : undefined}
//                       onKeyDown={
//                         clickable
//                           ? (event) => {
//                               if (event.key === "Enter") open();
//                             }
//                           : undefined
//                       }
//                       className={`grid w-full grid-cols-[3fr_1.4fr_1fr_1.4fr_40px] items-center border-b border-black/[0.04] px-5 py-4 text-left transition last:border-0 dark:border-white/[0.04] ${
//                         clickable
//                           ? "cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
//                           : ""
//                       }`}
//                     >
//                       <span className="flex min-w-0 items-start gap-3 pr-4">
//                         {(row.category === "knowledge" ||
//                           row.category === "none") && (
//                           <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
//                             <Brain size={15} />
//                           </span>
//                         )}
//                         <span className="min-w-0">
//                           <span className="block truncate text-[13px] font-medium">
//                             {row.title}
//                           </span>
//                           {row.subtitle && (
//                             <span className="mt-1 block text-[12px] text-zinc-500">
//                               {row.subtitle}
//                             </span>
//                           )}
//                         </span>
//                       </span>

//                       <span className="pr-3 text-[12px] text-zinc-600 dark:text-zinc-300">
//                         {row.typeText}
//                       </span>

//                       <span>
//                         <span
//                           className={`rounded-md px-2 py-1 text-[10px] font-semibold ${row.statusClass}`}
//                         >
//                           {row.statusText}
//                         </span>
//                       </span>

//                       <span className="pr-3 text-[12px] text-zinc-600 dark:text-zinc-300">
//                         {row.createdAt}
//                       </span>

//                       {clickable ? (
//                         <ChevronRight size={16} className="text-zinc-400" />
//                       ) : (
//                         <span />
//                       )}
//                     </div>
//                   );
//                 })
//               )}
//             </div>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }





import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Brain,
  Loader2,
  RefreshCw,
  AlertCircle,
  X,
  ChevronRight,
  Inbox,
} from "lucide-react";

import config from "../../../config/Config";
import { kbAuthHeaders } from "../knowledgebase/hooks/kbAuth";
import useSnackbar from "../knowledgebase/hooks/useSnackbar";

import {
  categoryTypeLabel,
  extractItems,
  formatDateTime,
  getCategory,
  getLearningError,
  getMovedIds,
  getSuggestionId,
  isReviewOnly,
  normalizeStatus,
  statusBadgeClass,
  statusLabel,
} from "./learningUtils";

// ============================================================
// SELF LEARNING DASHBOARD
//
// GET /learning/suggestions  -> knowledge + technical suggestions
//
// Tabs:
//   Pending           -> knowledge gap, knowledge correction, behavior
//                        improvement and "no learning needed" items
//   Approved/Rejected -> knowledge gap / knowledge correction results
//   Feedback history  -> reviewed items. Behavior improvement and
//                        "no learning needed" only land here AFTER the
//                        admin clicks "Move to Feedback History".
// ============================================================

const TABS = ["Pending", "Approved", "Rejected", "Feedback history"];

const GREEN = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
const AMBER = "bg-amber-500/10 text-amber-600 dark:text-amber-400";

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

// One table row, built from a suggestion and/or a feedback record
const buildRow = (suggestion, feedback, movedIds) => {
  const source = suggestion || feedback;
  const category = getCategory(suggestion || feedback);

  // Behavior improvement / no learning needed: moved to history by the admin
  const reviewOnly = Boolean(suggestion && isReviewOnly(suggestion));
  const moved = Boolean(
    reviewOnly &&
      movedIds &&
      movedIds.has(String(getSuggestionId(suggestion)))
  );

  let title = "--";
  let subtitle = "";

  if (suggestion) {
    title = suggestion.question || suggestion.issue || "--";
  } else {
    const text = String(
      feedback?.feedback || feedback?.comment || feedback?.text || ""
    ).trim();
    const stars = Number(feedback?.rating) || 0;

    title = [stars ? plural(stars, "star") : "", text || "Feedback"]
      .filter(Boolean)
      .join(" • ");

    subtitle =
      category === "none"
        ? "Feedback retained for analytics. No admin action needed."
        : feedback?.reason || feedback?.reasoning || "";
  }

  let statusText;
  let statusClass;

  if (moved) {
    statusText = "Resolved";
    statusClass = GREEN;
  } else if (category === "none") {
    statusText = suggestion ? statusLabel(suggestion.status) : "Resolved";
    statusClass = suggestion
      ? statusBadgeClass(suggestion.status)
      : GREEN;
  } else if (category === "unknown") {
    statusText = "Analyzing";
    statusClass = AMBER;
  } else if (category === "technical") {
    const resolved = suggestion && normalizeStatus(suggestion.status) !== "pending";
    statusText = resolved ? "Resolved" : "Open";
    statusClass = resolved ? GREEN : AMBER;
  } else {
    statusText = suggestion ? statusLabel(suggestion.status) : "Pending";
    statusClass = statusBadgeClass(suggestion ? suggestion.status : "pending");
  }

  return {
    key: `${suggestion ? "s" : "f"}-${getSuggestionId(source) || feedback?.id || Math.random()}`,
    suggestionId: suggestion ? getSuggestionId(suggestion) : "",
    category,
    reviewOnly,
    status: moved
      ? "moved"
      : suggestion
      ? normalizeStatus(suggestion.status)
      : "pending",
    title,
    subtitle,
    typeText: categoryTypeLabel(source),
    createdAt: formatDateTime(suggestion?.created_at || feedback?.created_at),
    statusText,
    statusClass,
  };
};

export default function SuggestionsList() {
  const navigate = useNavigate();
  const location = useLocation();
  const { snackbar } = useSnackbar();

  // Items the admin moved to Feedback history (re-read on every fetch)
  const [movedIds, setMovedIds] = useState(() => new Set(getMovedIds()));

  const [suggestions, setSuggestions] = useState([]);
  const [feedbackList] = useState(null); // no GET feedback endpoint (405), history uses suggestions
  const [activeTab, setActiveTab] = useState(
    TABS.includes(location.state?.tab) ? location.state.tab : "Pending"
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(async (silent = false) => {
    if (!silent) {
      setLoading(true);
      setError("");
    }

    // Pick up items moved to Feedback history from the review page
    setMovedIds(new Set(getMovedIds()));

    const options = { headers: { Accept: "*/*", ...kbAuthHeaders() } };

    const [suggestionResult] = await Promise.allSettled([
      axios.get(`${config.BASE_URL}/learning/suggestions`, options),
    ]);

    if (suggestionResult.status === "fulfilled") {
      setSuggestions(extractItems(suggestionResult.value.data));
    } else if (!silent) {
      setError(getLearningError(suggestionResult.reason));
    }


    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // New feedback is analyzed in the background, so pick up new
  // suggestions automatically (every 8s, and when the tab is focused).
  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible") fetchData(true);
    };

    const timer = setInterval(refresh, 8000);
    window.addEventListener("focus", refresh);

    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, [fetchData]);

  const { rows, cards, counts } = useMemo(() => {
    const suggestionRows = suggestions.map((item) =>
      buildRow(item, null, movedIds)
    );

    // Pending: knowledge gap / correction / behavior improvement /
    // no learning needed, until they are approved, rejected or moved.
    const reviewable = suggestionRows.filter(
      (r) => r.category === "knowledge" || r.category === "none"
    );

    // Approved / Rejected: knowledge items with a final decision
    const knowledge = suggestionRows.filter(
      (r) => r.category === "knowledge" && r.status !== "moved"
    );

    // A review-only item (behavior improvement / no learning needed)
    // stays OUT of history while it is still pending in the Pending tab.
    const inHistory = (r) => !(r.reviewOnly && r.status === "pending");

    let history;

    if (feedbackList) {
      const byFeedbackId = {};
      suggestions.forEach((item) => {
        if (item.feedback_id) byFeedbackId[String(item.feedback_id)] = item;
      });

      history = feedbackList
        .map((item) =>
          buildRow(byFeedbackId[String(item.id)] || null, item, movedIds)
        )
        .filter(inHistory);
    } else {
      history = suggestionRows.filter(inHistory);
    }

    const count = (list, status) =>
      list.filter((r) => r.status === status).length;

    return {
      rows: {
        Pending: reviewable.filter((r) => r.status === "pending"),
        Approved: knowledge.filter((r) => r.status === "approved"),
        Rejected: knowledge.filter((r) => r.status === "rejected"),
        "Feedback history": history,
      },
      counts: {
        Pending: count(reviewable, "pending"),
        Approved: count(knowledge, "approved"),
        Rejected: count(knowledge, "rejected"),
        "Feedback history": history.length,
      },
      cards: {
        total: suggestionRows.length,
        none: suggestionRows.filter((r) => r.category === "none").length,
        pending: count(reviewable, "pending"),
        approved: count(knowledge, "approved"),
      },
    };
  }, [suggestions, feedbackList, movedIds]);

  const visible = rows[activeTab] || [];

  const statCards = [
    { label: "Total feedback", value: cards.total, color: "" },
    {
      label: "No learning needed",
      value: cards.none,
      color: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Pending review",
      value: cards.pending,
      color: "text-amber-600 dark:text-amber-400",
    },
    {
      label: "Approved",
      value: cards.approved,
      color: "text-cyan-600 dark:text-cyan-400",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100">
      {snackbar}

      <main className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6 lg:p-7">
        {/* HEADER */}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold">Self Learning</h1>
            <p className="mt-1 text-xs text-zinc-500">
              Review AI learning suggestions generated from call feedback
            </p>
          </div>

          <button
            onClick={() => fetchData()}
            disabled={loading}
            className="flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 text-sm disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#101012]"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* ERROR */}

        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-600 dark:text-red-400">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p className="flex-1">{error}</p>
            <button onClick={() => setError("")}>
              <X size={15} />
            </button>
          </div>
        )}

        {/* SUMMARY CARDS */}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {statCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#101012]"
            >
              <p className="text-[12px] text-zinc-500">{card.label}</p>
              <p className={`mt-3 text-3xl font-semibold ${card.color}`}>
                {card.value}
              </p>
            </div>
          ))}
        </div>

        {/* TABS */}

        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex h-9 items-center gap-2 rounded-lg border px-4 text-[13px] font-medium transition ${
                activeTab === tab
                  ? "border-cyan-500/30 bg-cyan-500/[0.06] text-cyan-600 dark:text-cyan-400"
                  : "border-black/[0.08] bg-white text-zinc-700 dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-300"
              }`}
            >
              {tab}
              <span className="rounded-md bg-black/[0.05] px-1.5 py-0.5 text-[10px] dark:bg-white/[0.08]">
                {counts[tab]}
              </span>
            </button>
          ))}
        </div>

        {/* TABLE */}

        <section className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white dark:border-white/[0.08] dark:bg-[#101012]">
          <div className="overflow-x-auto">
            <div className="min-w-[950px]">
              <div className="grid grid-cols-[3fr_1.4fr_1fr_1.4fr_40px] border-b border-black/[0.06] px-5 py-3 dark:border-white/[0.06]">
                {["Question / Issue", "Type", "Status", "Date & Time", ""].map(
                  (heading, index) => (
                    <span
                      key={`${heading}-${index}`}
                      className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500"
                    >
                      {heading}
                    </span>
                  )
                )}
              </div>

              {loading ? (
                <div className="flex items-center justify-center gap-2 py-24 text-sm text-zinc-500">
                  <Loader2 size={18} className="animate-spin" />
                  Loading suggestions...
                </div>
              ) : visible.length === 0 ? (
                <div className="py-24 text-center">
                  <Inbox
                    size={36}
                    className="mx-auto text-zinc-300 dark:text-zinc-600"
                  />
                  <p className="mt-4 text-[13px] text-zinc-500">
                    No {activeTab.toLowerCase()} items
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Submit feedback on a completed call to generate one
                  </p>
                </div>
              ) : (
                visible.map((row) => {
                  const clickable = Boolean(row.suggestionId);
                  const open = () =>
                    navigate(`/self-learning/${row.suggestionId}`);

                  return (
                    <div
                      key={row.key}
                      role={clickable ? "button" : undefined}
                      tabIndex={clickable ? 0 : undefined}
                      onClick={clickable ? open : undefined}
                      onKeyDown={
                        clickable
                          ? (event) => {
                              if (event.key === "Enter") open();
                            }
                          : undefined
                      }
                      className={`grid w-full grid-cols-[3fr_1.4fr_1fr_1.4fr_40px] items-center border-b border-black/[0.04] px-5 py-4 text-left transition last:border-0 dark:border-white/[0.04] ${
                        clickable
                          ? "cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                          : ""
                      }`}
                    >
                      <span className="flex min-w-0 items-start gap-3 pr-4">
                        {(row.category === "knowledge" ||
                          row.category === "none") && (
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                            <Brain size={15} />
                          </span>
                        )}
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-medium">
                            {row.title}
                          </span>
                          {row.subtitle && (
                            <span className="mt-1 block text-[12px] text-zinc-500">
                              {row.subtitle}
                            </span>
                          )}
                        </span>
                      </span>

                      <span className="pr-3 text-[12px] text-zinc-600 dark:text-zinc-300">
                        {row.typeText}
                      </span>

                      <span>
                        <span
                          className={`rounded-md px-2 py-1 text-[10px] font-semibold ${row.statusClass}`}
                        >
                          {row.statusText}
                        </span>
                      </span>

                      <span className="pr-3 text-[12px] text-zinc-600 dark:text-zinc-300">
                        {row.createdAt}
                      </span>

                      {clickable ? (
                        <ChevronRight size={16} className="text-zinc-400" />
                      ) : (
                        <span />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}