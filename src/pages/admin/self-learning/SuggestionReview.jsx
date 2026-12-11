

// import React, { useCallback, useEffect, useRef, useState } from "react";
// import axios from "axios";
// import { useNavigate, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Loader2,
//   AlertCircle,
//   X,
//   Plus,
//   Trash2,
//   CheckCircle2,
//   XCircle,
//   Star,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// import config from "../../../config/Config";
// import ConfirmDialog from "../../../components/common/ConfirmDialog";
// import { kbAuthHeaders } from "../knowledgebase/hooks/kbAuth";
// import useSnackbar, {
//   flashSnackbar,
// } from "../knowledgebase/hooks/useSnackbar";

// import IndexingStatus from "./IndexingStatus";

// import {
//   extractItems,
//   formatDateTime,
//   getAssignedKbIds,
//   getLearningError,
//   getSourceName,
//   getSuggestedAnswer,
//   isCorrectionType,
//   isKbActive,
//   isKnowledgeEligible,
//   normalizeStatus,
//   statusBadgeClass,
//   statusLabel,
//   toList,
//   typeLabel,
//   unwrap,
// } from "./learningUtils";

// const MAX_ALTERNATIVES = 10;
// const ALT_PAGE_SIZE = 5;

// const headers = () => ({ Accept: "*/*", ...kbAuthHeaders() });

// // ------------------------------------------------------------
// // Customer feedback lookup. The backend may return the rating and the
// // description at the top level or nested, so search the object.
// // ------------------------------------------------------------

// const RATING_KEYS = ["rating", "stars", "star_rating", "feedback_rating"];
// const TEXT_KEYS = [
//   "feedback_text",
//   "user_feedback",
//   "customer_feedback",
//   "feedback_description",
//   "feedback_comment",
//   "feedback_message",
//   "comment",
//   "feedback",
//   "review",
// ];

// const findFeedback = (source, depth = 0) => {
//   const found = { rating: 0, text: "" };
//   if (!source || typeof source !== "object" || depth > 3) return found;

//   for (const key of RATING_KEYS) {
//     const value = Number(source[key]);
//     if (!found.rating && value >= 1 && value <= 5) found.rating = value;
//   }

//   for (const key of TEXT_KEYS) {
//     const value = source[key];
//     if (!found.text && typeof value === "string" && value.trim()) {
//       found.text = value.trim();
//     }
//   }

//   Object.values(source).forEach((value) => {
//     if (found.rating && found.text) return;
//     if (value && typeof value === "object" && !Array.isArray(value)) {
//       const nested = findFeedback(value, depth + 1);
//       if (!found.rating) found.rating = nested.rating;
//       if (!found.text) found.text = nested.text;
//     }
//   });

//   return found;
// };


// // ============================================================
// // REVIEW ONE SUGGESTION
// // GET    /learning/suggestions/{id}
// // POST   /learning/suggestions/{id}/approve
// // POST   /learning/suggestions/{id}/reject
// // GET    /agents/{agent_id}                (assigned knowledge bases)
// // GET    /knowledge-bases                  (available knowledge bases)
// // GET    /knowledge-bases/{kb_id}/sources  (replace source list)
// // ============================================================

// export default function SuggestionReview() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { showSnackbar, snackbar } = useSnackbar();

//   const [suggestion, setSuggestion] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // editable approval form
//   const [answer, setAnswer] = useState("");
//   const [alternatives, setAlternatives] = useState([]);
//   const [kbId, setKbId] = useState("");
//   const [replaceSourceId, setReplaceSourceId] = useState("");
//   const formReady = useRef(false);
//   const [altPage, setAltPage] = useState(0);

//   // knowledge bases / sources
//   const [kbOptions, setKbOptions] = useState([]);
//   const [kbOnlyAssigned, setKbOnlyAssigned] = useState(false);
//   const [kbAgentName, setKbAgentName] = useState("");
//   const [kbLoading, setKbLoading] = useState(false);
//   const [kbSources, setKbSources] = useState([]);

//   // actions
//   const [submitting, setSubmitting] = useState(""); // "approve" | "reject" | ""
//   const [confirmReject, setConfirmReject] = useState(false);
//   const [approvedInfo, setApprovedInfo] = useState(null);

//   // --------------------------------------------------
//   // FETCH SUGGESTION
//   // --------------------------------------------------

//   const fetchSuggestion = useCallback(async () => {
//     try {
//       setError("");

//       const response = await axios.get(
//         `${config.BASE_URL}/learning/suggestions/${encodeURIComponent(id)}`,
//         { headers: headers() }
//       );

//       const raw =
//         response.data && typeof response.data === "object"
//           ? response.data
//           : {};
//       const data = { ...raw, ...unwrap(response.data) };
//       setSuggestion(data);
//       return data;
//     } catch (err) {
//       setError(getLearningError(err));
//       return null;
//     } finally {
//       setLoading(false);
//     }
//   }, [id]);

//   useEffect(() => {
//     formReady.current = false;
//     setLoading(true);
//     fetchSuggestion();
//   }, [fetchSuggestion]);

//   const status = normalizeStatus(suggestion?.status);
//   const isPending = status === "pending";
//   const eligible = isKnowledgeEligible(suggestion?.learning_type);
//   const canApprove = isPending && eligible;
//   const showReplace = isCorrectionType(suggestion?.learning_type);

//   // Fill the edit form once, from the loaded suggestion
//   useEffect(() => {
//     if (!suggestion || formReady.current) return;

//     setAnswer(
//       suggestion.approved_answer || getSuggestedAnswer(suggestion) || ""
//     );

//     const approvedAlt = toList(suggestion.approved_alternative_questions);
//     setAlternatives(
//       (approvedAlt.length > 0
//         ? approvedAlt
//         : toList(suggestion.alternative_questions)
//       ).slice(0, MAX_ALTERNATIVES)
//     );

//     formReady.current = true;
//   }, [suggestion]);

//   // --------------------------------------------------
//   // KNOWLEDGE BASES (assigned to the agent, active only)
//   // --------------------------------------------------

//   useEffect(() => {
//     if (!canApprove) return undefined;

//     let cancelled = false;

//     const loadKnowledgeBases = async () => {
//       try {
//         setKbLoading(true);

//         const kbResponse = await axios.get(
//           `${config.BASE_URL}/knowledge-bases`,
//           { headers: headers() }
//         );

//         let list = extractItems(kbResponse.data).filter(isKbActive);
//         let assignedOnly = false;

//         // Find the agent of this suggestion: directly, or through its call.
//         let agentId = suggestion?.agent_id || suggestion?.agent?.id || "";
//         let agentName = suggestion?.agent_name || suggestion?.agent?.name || "";

//         if (!agentId && suggestion?.call_id) {
//           try {
//             const callResponse = await axios.get(
//               `${config.BASE_URL}/calls/${encodeURIComponent(
//                 suggestion.call_id
//               )}`,
//               { headers: headers() }
//             );

//             agentId =
//               callResponse.data?.agent_id || callResponse.data?.agent?.id || "";
//             agentName = agentName || callResponse.data?.agent_name || "";
//           } catch {
//             /* fall back to all active knowledge bases */
//           }
//         }

//         if (agentId) {
//           try {
//             const agentResponse = await axios.get(
//               `${config.BASE_URL}/agents/${agentId}`,
//               { headers: headers() }
//             );

//             const assigned = getAssignedKbIds(agentResponse.data);
//             agentName = agentResponse.data?.name || agentName;

//             if (assigned.length > 0) {
//               list = list.filter((kb) => assigned.includes(String(kb.id)));
//               assignedOnly = true;
//             }
//           } catch {
//             /* fall back to all active knowledge bases */
//           }
//         }

//         if (cancelled) return;

//         setKbOptions(list);
//         setKbOnlyAssigned(assignedOnly);
//         setKbAgentName(agentName);

//         setKbId((current) => {
//           if (current) return current;
//           if (list.length === 1) return String(list[0].id);

//           const preset = suggestion?.knowledge_base_id;
//           return preset && list.some((kb) => String(kb.id) === String(preset))
//             ? String(preset)
//             : "";
//         });
//       } catch (err) {
//         if (!cancelled) setError(getLearningError(err));
//       } finally {
//         if (!cancelled) setKbLoading(false);
//       }
//     };

//     loadKnowledgeBases();

//     return () => {
//       cancelled = true;
//     };
//   }, [canApprove, suggestion]);

//   // Sources of the selected KB (only to pick a source to replace)
//   useEffect(() => {
//     setReplaceSourceId("");
//     setKbSources([]);

//     if (!canApprove || !showReplace || !kbId) return undefined;

//     let cancelled = false;

//     axios
//       .get(`${config.BASE_URL}/knowledge-bases/${kbId}/sources`, {
//         headers: headers(),
//       })
//       .then((response) => {
//         if (!cancelled) setKbSources(extractItems(response.data));
//       })
//       .catch(() => {
//         /* replacing is optional - ignore */
//       });

//     return () => {
//       cancelled = true;
//     };
//   }, [canApprove, showReplace, kbId]);

//   // --------------------------------------------------
//   // ALTERNATIVE QUESTIONS
//   // --------------------------------------------------

//   const updateAlternative = (index, value) =>
//     setAlternatives((list) =>
//       list.map((item, i) => (i === index ? value : item))
//     );

//   const removeAlternative = (index) =>
//     setAlternatives((list) => list.filter((_, i) => i !== index));

//   const addAlternative = () => {
//     if (alternatives.length >= MAX_ALTERNATIVES) return;
//     setAlternatives((list) =>
//       list.length >= MAX_ALTERNATIVES ? list : [...list, ""]
//     );
//     setAltPage(Math.floor(alternatives.length / ALT_PAGE_SIZE));
//   };

//   // --------------------------------------------------
//   // APPROVE
//   // --------------------------------------------------

//   const handleApprove = async () => {
//     if (submitting) return;

//     if (!kbId) {
//       setError("Please select a knowledge base.");
//       return;
//     }

//     if (!answer.trim()) {
//       setError("The approved answer cannot be empty.");
//       return;
//     }

//     const approvedAlternatives = alternatives
//       .map((item) => item.trim())
//       .filter(Boolean)
//       .slice(0, MAX_ALTERNATIVES);

//     try {
//       setSubmitting("approve");
//       setError("");

//       const response = await axios.post(
//         `${config.BASE_URL}/learning/suggestions/${encodeURIComponent(
//           id
//         )}/approve`,
//         {
//           knowledge_base_id: kbId,
//           approved_answer: answer.trim(),
//           approved_alternative_questions: approvedAlternatives,
//           replace_source_id: replaceSourceId || null,
//         },
//         { headers: headers() }
//       );

//       const result = unwrap(response.data) || {};

//       setApprovedInfo({
//         kbId,
//         sourceId:
//           result.source_id ||
//           result.knowledge_source_id ||
//           result.source?.id ||
//           response.data?.source_id ||
//           "",
//       });

//       showSnackbar("Suggestion approved. Indexing started.");
//       await fetchSuggestion();
//     } catch (err) {
//       setError(getLearningError(err));
//     } finally {
//       setSubmitting("");
//     }
//   };

//   // --------------------------------------------------
//   // REJECT
//   // --------------------------------------------------

//   const handleReject = async () => {
//     if (submitting) return;

//     try {
//       setSubmitting("reject");
//       setError("");

//       await axios.post(
//         `${config.BASE_URL}/learning/suggestions/${encodeURIComponent(
//           id
//         )}/reject`,
//         null,
//         { headers: headers() }
//       );

//       flashSnackbar("Suggestion rejected");
//       navigate("/self-learning");
//     } catch (err) {
//       setError(getLearningError(err));
//       setConfirmReject(false);
//     } finally {
//       setSubmitting("");
//     }
//   };

//   // --------------------------------------------------
//   // RENDER
//   // --------------------------------------------------

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-zinc-100 text-zinc-500 dark:bg-[#09090B]">
//         <Loader2 className="mr-2 animate-spin" size={20} />
//         Loading suggestion...
//       </div>
//     );
//   }

//   if (!suggestion) {
//     return (
//       <div className="min-h-screen bg-zinc-100 p-6 dark:bg-[#09090B]">
//         <button
//           onClick={() => navigate("/self-learning")}
//           className="mb-5 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300"
//         >
//           <ArrowLeft size={16} />
//           Back to Self Learning
//         </button>

//         <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-600 dark:text-red-400">
//           <AlertCircle size={16} className="mt-0.5 shrink-0" />
//           {error || "Suggestion not found."}
//         </div>
//       </div>
//     );
//   }

//   const card =
//     "rounded-xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#101012]";
//   const label =
//     "text-[10px] font-semibold uppercase tracking-wider text-zinc-500";
//   const input =
//     "w-full rounded-lg border border-black/[0.08] bg-transparent text-[13px] outline-none placeholder:text-zinc-500 focus:border-cyan-500/50 dark:border-white/[0.08]";

//   // customer feedback
//   const { rating: feedbackRating, text: feedbackText } =
//     findFeedback(suggestion);

//   // alternative questions pagination
//   const altTotalPages = Math.max(
//     1,
//     Math.ceil(alternatives.length / ALT_PAGE_SIZE)
//   );
//   const altCurrentPage = Math.min(altPage, altTotalPages - 1);
//   const altPageItems = alternatives
//     .map((item, index) => ({ item, index }))
//     .slice(
//       altCurrentPage * ALT_PAGE_SIZE,
//       altCurrentPage * ALT_PAGE_SIZE + ALT_PAGE_SIZE
//     );
//   const approvedAlternatives = toList(
//     suggestion.approved_alternative_questions
//   );
//   const statusKbId = approvedInfo?.kbId || suggestion.knowledge_base_id || "";

//   return (
//     <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100">
//       {snackbar}

//       <main className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6 lg:p-7">
//         {/* HEADER */}

//         <div className="flex flex-wrap items-start justify-between gap-3">
//           <div>
//             <button
//               onClick={() => navigate("/self-learning")}
//               className="mb-3 flex items-center gap-2 text-xs text-zinc-500 hover:text-cyan-500"
//             >
//               <ArrowLeft size={15} />
//               Back to Self Learning
//             </button>

//             <div className="flex flex-wrap items-center gap-3">
//               <h1 className="text-2xl font-semibold">Review Suggestion</h1>

//               <span
//                 className={`rounded-md px-2 py-1 text-[10px] font-semibold ${statusBadgeClass(
//                   suggestion.status
//                 )}`}
//               >
//                 {statusLabel(suggestion.status)}
//               </span>
//             </div>

//             <p className="mt-1 text-xs text-zinc-500">
//               {typeLabel(suggestion.learning_type)} · Created{" "}
//               {formatDateTime(suggestion.created_at)}
//               {suggestion.reviewed_at
//                 ? ` · Reviewed ${formatDateTime(suggestion.reviewed_at)}`
//                 : ""}
//             </p>
//           </div>

//           {isPending && (
//             <button
//               onClick={() => setConfirmReject(true)}
//               disabled={Boolean(submitting)}
//               className="flex h-9 items-center gap-2 rounded-lg border border-red-500/30 px-3 text-sm font-medium text-red-600 hover:bg-red-500/[0.06] disabled:opacity-50 dark:text-red-400"
//             >
//               <XCircle size={15} />
//               Reject
//             </button>
//           )}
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

//         <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
//           {/* ------------------ AI SUGGESTION (READ ONLY) ------------------ */}

//           <div className="space-y-5">
//             <div className={card}>
//               <p className={label}>User Feedback</p>

//               {feedbackRating > 0 && (
//                 <div className="mt-2 flex items-center gap-1">
//                   {[1, 2, 3, 4, 5].map((value) => (
//                     <Star
//                       key={value}
//                       size={16}
//                       className={
//                         value <= feedbackRating
//                           ? "fill-amber-400 text-amber-400"
//                           : "text-zinc-300 dark:text-zinc-600"
//                       }
//                     />
//                   ))}
//                 </div>
//               )}

//               <p className="mt-2 whitespace-pre-wrap text-[13px] text-zinc-700 dark:text-zinc-300">
//                 {feedbackText || (feedbackRating > 0 ? "" : "--")}
//               </p>
//             </div>

//             <div className={card}>
//               <p className={label}>Original Question</p>
//               <p className="mt-2 text-[14px] font-medium">
//                 {suggestion.question || "--"}
//               </p>
//             </div>

//             <div className={card}>
//               <p className={label}>Previous Answer</p>
//               <p className="mt-2 whitespace-pre-wrap text-[13px] text-zinc-700 dark:text-zinc-300">
//                 {suggestion.previous_answer || "--"}
//               </p>
//             </div>

//             <div className={card}>
//               <p className={label}>AI Suggested Answer</p>
//               <p className="mt-2 whitespace-pre-wrap text-[13px]">
//                 {getSuggestedAnswer(suggestion) || "--"}
//               </p>
//             </div>

//             <div className={card}>
//               <p className={label}>Reasoning</p>
//               <p className="mt-2 whitespace-pre-wrap text-[13px] text-zinc-700 dark:text-zinc-300">
//                 {suggestion.reasoning || "--"}
//               </p>
//             </div>
//           </div>

//           {/* ------------------ APPROVAL / RESULT ------------------ */}

//           <div className="space-y-5">
//             {canApprove && (
//               <div className={`${card} space-y-5`}>
//                 <h2 className="text-sm font-semibold">
//                   Approve Knowledge
//                 </h2>

//                 {/* KNOWLEDGE BASE */}

//                 <div className="space-y-1.5">
//                   <label className={label}>Knowledge Base</label>

//                   <select
//                     value={kbId}
//                     onChange={(event) => setKbId(event.target.value)}
//                     disabled={kbLoading || Boolean(submitting)}
//                     className={`${input} h-10 px-3`}
//                   >
//                     <option value="">
//                       {kbLoading
//                         ? "Loading knowledge bases..."
//                         : "Select a knowledge base"}
//                     </option>

//                     {kbOptions.map((kb) => (
//                       <option key={kb.id} value={kb.id}>
//                         {kb.name || kb.title || kb.id}
//                       </option>
//                     ))}
//                   </select>

//                   {!kbLoading && (
//                     <p className="text-[11px] text-zinc-500">
//                       {kbOptions.length === 0
//                         ? "No active knowledge base available."
//                         : kbOnlyAssigned
//                         ? `Showing active knowledge bases assigned to ${
//                             kbAgentName || "this agent"
//                           }.`
//                         : "Could not find the agent's assigned knowledge bases, so all active knowledge bases are shown."}
//                     </p>
//                   )}
//                 </div>

//                 {/* ANSWER */}

//                 <div className="space-y-1.5">
//                   <label className={label}>Approved Answer</label>

//                   <textarea
//                     value={answer}
//                     onChange={(event) => setAnswer(event.target.value)}
//                     rows={5}
//                     disabled={Boolean(submitting)}
//                     className={`${input} resize-none p-3`}
//                   />
//                 </div>

//                 {/* ALTERNATIVES */}

//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between">
//                     <label className={label}>
//                       Alternative Questions ({alternatives.length}/
//                       {MAX_ALTERNATIVES})
//                     </label>

//                     <button
//                       type="button"
//                       onClick={addAlternative}
//                       disabled={
//                         alternatives.length >= MAX_ALTERNATIVES ||
//                         Boolean(submitting)
//                       }
//                       className="flex items-center gap-1 text-xs text-cyan-600 disabled:opacity-40 dark:text-cyan-400"
//                     >
//                       <Plus size={13} />
//                       Add
//                     </button>
//                   </div>

//                   {alternatives.length === 0 && (
//                     <p className="text-[12px] text-zinc-500">
//                       No alternative questions.
//                     </p>
//                   )}

//                   {altPageItems.map(({ item, index }) => (
//                     <div key={index} className="flex items-center gap-2">
//                       <input
//                         value={item}
//                         onChange={(event) =>
//                           updateAlternative(index, event.target.value)
//                         }
//                         disabled={Boolean(submitting)}
//                         className={`${input} h-10 px-3`}
//                       />

//                       <button
//                         type="button"
//                         onClick={() => removeAlternative(index)}
//                         disabled={Boolean(submitting)}
//                         aria-label="Remove question"
//                         className="rounded-lg p-2 text-zinc-400 hover:text-red-500 disabled:opacity-40"
//                       >
//                         <Trash2 size={15} />
//                       </button>
//                     </div>
//                   ))}

//                   {alternatives.length > ALT_PAGE_SIZE && (
//                     <div className="flex items-center justify-between pt-1">
//                       <button
//                         type="button"
//                         onClick={() =>
//                           setAltPage(Math.max(0, altCurrentPage - 1))
//                         }
//                         disabled={altCurrentPage === 0}
//                         className="flex items-center gap-1 text-xs text-cyan-600 disabled:opacity-40 dark:text-cyan-400"
//                       >
//                         <ChevronLeft size={14} />
//                         Previous
//                       </button>

//                       <span className="text-xs text-zinc-500">
//                         Page {altCurrentPage + 1} of {altTotalPages}
//                       </span>

//                       <button
//                         type="button"
//                         onClick={() =>
//                           setAltPage(
//                             Math.min(altTotalPages - 1, altCurrentPage + 1)
//                           )
//                         }
//                         disabled={altCurrentPage >= altTotalPages - 1}
//                         className="flex items-center gap-1 text-xs text-cyan-600 disabled:opacity-40 dark:text-cyan-400"
//                       >
//                         Next
//                         <ChevronRight size={14} />
//                       </button>
//                     </div>
//                   )}
//                 </div>

//                 {/* REPLACE SOURCE (corrections only) */}

//                 {showReplace && (
//                   <div className="space-y-1.5">
//                     <label className={label}>
//                       Replace Existing Source (optional)
//                     </label>

//                     <select
//                       value={replaceSourceId}
//                       onChange={(event) =>
//                         setReplaceSourceId(event.target.value)
//                       }
//                       disabled={!kbId || Boolean(submitting)}
//                       className={`${input} h-10 px-3`}
//                     >
//                       <option value="">
//                         None - add as a new source
//                       </option>

//                       {kbSources.map((source) => (
//                         <option key={source.id} value={source.id}>
//                           {getSourceName(source)}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 )}

//                 <button
//                   onClick={handleApprove}
//                   disabled={Boolean(submitting) || kbLoading}
//                   className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-cyan-600 text-sm font-medium text-white hover:bg-cyan-700 disabled:opacity-50"
//                 >
//                   {submitting === "approve" ? (
//                     <Loader2 size={15} className="animate-spin" />
//                   ) : (
//                     <CheckCircle2 size={15} />
//                   )}
//                   {submitting === "approve"
//                     ? "Approving..."
//                     : "Approve & Index"}
//                 </button>
//               </div>
//             )}

//             {isPending && !eligible && (
//               <div className={card}>
//                 <p className="text-[13px] text-zinc-600 dark:text-zinc-300">
//                   Only knowledge correction and knowledge gap suggestions can
//                   be approved into a knowledge base. You can still reject this
//                   suggestion.
//                 </p>
//               </div>
//             )}

//             {/* REVIEWED RESULT */}

//             {!isPending && (
//               <div className={`${card} space-y-4`}>
//                 <h2 className="text-sm font-semibold">
//                   {status === "approved"
//                     ? "Approved Knowledge"
//                     : "Rejected"}
//                 </h2>

//                 {status === "approved" ? (
//                   <>
//                     <div>
//                       <p className={label}>Approved Answer</p>
//                       <p className="mt-2 whitespace-pre-wrap text-[13px]">
//                         {suggestion.approved_answer || "--"}
//                       </p>
//                     </div>

//                     <div>
//                       <p className={label}>Approved Alternative Questions</p>

//                       {approvedAlternatives.length === 0 ? (
//                         <p className="mt-2 text-[13px] text-zinc-500">--</p>
//                       ) : (
//                         <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px]">
//                           {approvedAlternatives.map((item, index) => (
//                             <li key={`${item}-${index}`}>{item}</li>
//                           ))}
//                         </ul>
//                       )}
//                     </div>
//                   </>
//                 ) : (
//                   <p className="text-[13px] text-zinc-500">
//                     This suggestion was rejected. The knowledge base was not
//                     updated.
//                   </p>
//                 )}
//               </div>
//             )}

//             {/* INDEXING STATUS (after approval) */}

//             {status === "approved" &&
//               (statusKbId ? (
//                 <IndexingStatus
//                   knowledgeBaseId={statusKbId}
//                   sourceId={approvedInfo?.sourceId}
//                 />
//               ) : (
//                 <div className={card}>
//                   <p className="text-[13px] text-zinc-500">
//                     The knowledge base for this approval was not returned by
//                     the backend, so indexing status cannot be shown here.
//                     Check the knowledge base sources page.
//                   </p>
//                 </div>
//               ))}
//           </div>
//         </section>
//       </main>

//       <ConfirmDialog
//         isOpen={confirmReject}
//         title="Reject this suggestion?"
//         description="The knowledge base will not be updated."
//         confirmLabel="Reject"
//         isLoading={submitting === "reject"}
//         onConfirm={handleReject}
//         onClose={() => {
//           if (!submitting) setConfirmReject(false);
//         }}
//       />
//     </div>
//   );
// }





import React, { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Loader2,
  AlertCircle,
  X,
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  Star,
  ChevronLeft,
  ChevronRight,
  History,
} from "lucide-react";

import config from "../../../config/Config";
import ConfirmDialog from "../../../components/common/ConfirmDialog";
import { kbAuthHeaders } from "../knowledgebase/hooks/kbAuth";
import useSnackbar, {
  flashSnackbar,
} from "../knowledgebase/hooks/useSnackbar";

import IndexingStatus from "./IndexingStatus";

import {
  categoryTypeLabel,
  extractItems,
  formatDateTime,
  getAssignedKbIds,
  getMovedIds,
  getLearningError,
  getSourceName,
  getSuggestedAnswer,
  isCorrectionType,
  isKbActive,
  isKnowledgeEligible,
  isReviewOnly,
  markMovedToHistory,
  normalizeStatus,
  statusBadgeClass,
  statusLabel,
  toList,
  typeLabel,
  unwrap,
} from "./learningUtils";

const MAX_ALTERNATIVES = 10;
const ALT_PAGE_SIZE = 5;

const headers = () => ({ Accept: "*/*", ...kbAuthHeaders() });

// ------------------------------------------------------------
// Customer feedback lookup. The backend may return the rating and the
// description at the top level or nested, so search the object.
// ------------------------------------------------------------

const RATING_KEYS = ["rating", "stars", "star_rating", "feedback_rating"];
const TEXT_KEYS = [
  "feedback_text",
  "user_feedback",
  "customer_feedback",
  "feedback_description",
  "feedback_comment",
  "feedback_message",
  "comment",
  "feedback",
  "review",
];

const findFeedback = (source, depth = 0) => {
  const found = { rating: 0, text: "" };
  if (!source || typeof source !== "object" || depth > 3) return found;

  for (const key of RATING_KEYS) {
    const value = Number(source[key]);
    if (!found.rating && value >= 1 && value <= 5) found.rating = value;
  }

  for (const key of TEXT_KEYS) {
    const value = source[key];
    if (!found.text && typeof value === "string" && value.trim()) {
      found.text = value.trim();
    }
  }

  Object.values(source).forEach((value) => {
    if (found.rating && found.text) return;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const nested = findFeedback(value, depth + 1);
      if (!found.rating) found.rating = nested.rating;
      if (!found.text) found.text = nested.text;
    }
  });

  return found;
};


// ============================================================
// REVIEW ONE SUGGESTION
// GET    /learning/suggestions/{id}
// POST   /learning/suggestions/{id}/approve
// POST   /learning/suggestions/{id}/reject
// GET    /agents/{agent_id}                (assigned knowledge bases)
// GET    /knowledge-bases                  (available knowledge bases)
// GET    /knowledge-bases/{kb_id}/sources  (replace source list)
// ============================================================

export default function SuggestionReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showSnackbar, snackbar } = useSnackbar();

  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // editable approval form
  const [answer, setAnswer] = useState("");
  const [alternatives, setAlternatives] = useState([]);
  const [kbId, setKbId] = useState("");
  const [replaceSourceId, setReplaceSourceId] = useState("");
  const formReady = useRef(false);
  const [altPage, setAltPage] = useState(0);

  // knowledge bases / sources
  const [kbOptions, setKbOptions] = useState([]);
  const [kbOnlyAssigned, setKbOnlyAssigned] = useState(false);
  const [kbAgentName, setKbAgentName] = useState("");
  const [kbLoading, setKbLoading] = useState(false);
  const [kbSources, setKbSources] = useState([]);

  // actions
  const [submitting, setSubmitting] = useState(""); // "approve" | "reject" | ""
  const [confirmReject, setConfirmReject] = useState(false);
  const [approvedInfo, setApprovedInfo] = useState(null);

  // --------------------------------------------------
  // FETCH SUGGESTION
  // --------------------------------------------------

  const fetchSuggestion = useCallback(async () => {
    try {
      setError("");

      const response = await axios.get(
        `${config.BASE_URL}/learning/suggestions/${encodeURIComponent(id)}`,
        { headers: headers() }
      );

      const raw =
        response.data && typeof response.data === "object"
          ? response.data
          : {};
      const data = { ...raw, ...unwrap(response.data) };
      setSuggestion(data);
      return data;
    } catch (err) {
      setError(getLearningError(err));
      return null;
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    formReady.current = false;
    setLoading(true);
    fetchSuggestion();
  }, [fetchSuggestion]);

  const status = normalizeStatus(suggestion?.status);
  const isPending = status === "pending";
  const eligible = isKnowledgeEligible(suggestion?.learning_type);
  // Behavior improvement / no learning needed: no knowledge base, only "Move to Feedback History"
  const reviewOnly = isReviewOnly(suggestion);
  const moved =
    isPending && reviewOnly && getMovedIds().includes(String(id));
  const canApprove = isPending && eligible && !reviewOnly;
  const showReplace = isCorrectionType(suggestion?.learning_type);

  // Fill the edit form once, from the loaded suggestion
  useEffect(() => {
    if (!suggestion || formReady.current) return;

    setAnswer(
      suggestion.approved_answer || getSuggestedAnswer(suggestion) || ""
    );

    const approvedAlt = toList(suggestion.approved_alternative_questions);
    setAlternatives(
      (approvedAlt.length > 0
        ? approvedAlt
        : toList(suggestion.alternative_questions)
      ).slice(0, MAX_ALTERNATIVES)
    );

    formReady.current = true;
  }, [suggestion]);

  // --------------------------------------------------
  // KNOWLEDGE BASES (assigned to the agent, active only)
  // --------------------------------------------------

  useEffect(() => {
    if (!canApprove) return undefined;

    let cancelled = false;

    const loadKnowledgeBases = async () => {
      try {
        setKbLoading(true);

        const kbResponse = await axios.get(
          `${config.BASE_URL}/knowledge-bases`,
          { headers: headers() }
        );

        let list = extractItems(kbResponse.data).filter(isKbActive);
        let assignedOnly = false;

        // Find the agent of this suggestion: directly, or through its call.
        let agentId = suggestion?.agent_id || suggestion?.agent?.id || "";
        let agentName = suggestion?.agent_name || suggestion?.agent?.name || "";

        if (!agentId && suggestion?.call_id) {
          try {
            const callResponse = await axios.get(
              `${config.BASE_URL}/calls/${encodeURIComponent(
                suggestion.call_id
              )}`,
              { headers: headers() }
            );

            agentId =
              callResponse.data?.agent_id || callResponse.data?.agent?.id || "";
            agentName = agentName || callResponse.data?.agent_name || "";
          } catch {
            /* fall back to all active knowledge bases */
          }
        }

        if (agentId) {
          try {
            const agentResponse = await axios.get(
              `${config.BASE_URL}/agents/${agentId}`,
              { headers: headers() }
            );

            const assigned = getAssignedKbIds(agentResponse.data);
            agentName = agentResponse.data?.name || agentName;

            if (assigned.length > 0) {
              list = list.filter((kb) => assigned.includes(String(kb.id)));
              assignedOnly = true;
            }
          } catch {
            /* fall back to all active knowledge bases */
          }
        }

        if (cancelled) return;

        setKbOptions(list);
        setKbOnlyAssigned(assignedOnly);
        setKbAgentName(agentName);

        setKbId((current) => {
          if (current) return current;
          if (list.length === 1) return String(list[0].id);

          const preset = suggestion?.knowledge_base_id;
          return preset && list.some((kb) => String(kb.id) === String(preset))
            ? String(preset)
            : "";
        });
      } catch (err) {
        if (!cancelled) setError(getLearningError(err));
      } finally {
        if (!cancelled) setKbLoading(false);
      }
    };

    loadKnowledgeBases();

    return () => {
      cancelled = true;
    };
  }, [canApprove, suggestion]);

  // Sources of the selected KB (only to pick a source to replace)
  useEffect(() => {
    setReplaceSourceId("");
    setKbSources([]);

    if (!canApprove || !showReplace || !kbId) return undefined;

    let cancelled = false;

    axios
      .get(`${config.BASE_URL}/knowledge-bases/${kbId}/sources`, {
        headers: headers(),
      })
      .then((response) => {
        if (!cancelled) setKbSources(extractItems(response.data));
      })
      .catch(() => {
        /* replacing is optional - ignore */
      });

    return () => {
      cancelled = true;
    };
  }, [canApprove, showReplace, kbId]);

  // --------------------------------------------------
  // ALTERNATIVE QUESTIONS
  // --------------------------------------------------

  const updateAlternative = (index, value) =>
    setAlternatives((list) =>
      list.map((item, i) => (i === index ? value : item))
    );

  const removeAlternative = (index) =>
    setAlternatives((list) => list.filter((_, i) => i !== index));

  const addAlternative = () => {
    if (alternatives.length >= MAX_ALTERNATIVES) return;
    setAlternatives((list) =>
      list.length >= MAX_ALTERNATIVES ? list : [...list, ""]
    );
    setAltPage(Math.floor(alternatives.length / ALT_PAGE_SIZE));
  };

  // --------------------------------------------------
  // APPROVE
  // --------------------------------------------------

  const handleApprove = async () => {
    if (submitting) return;

    if (!kbId) {
      setError("Please select a knowledge base.");
      return;
    }

    if (!answer.trim()) {
      setError("The approved answer cannot be empty.");
      return;
    }

    const approvedAlternatives = alternatives
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, MAX_ALTERNATIVES);

    try {
      setSubmitting("approve");
      setError("");

      const response = await axios.post(
        `${config.BASE_URL}/learning/suggestions/${encodeURIComponent(
          id
        )}/approve`,
        {
          knowledge_base_id: kbId,
          approved_answer: answer.trim(),
          approved_alternative_questions: approvedAlternatives,
          replace_source_id: replaceSourceId || null,
        },
        { headers: headers() }
      );

      const result = unwrap(response.data) || {};

      setApprovedInfo({
        kbId,
        sourceId:
          result.source_id ||
          result.knowledge_source_id ||
          result.source?.id ||
          response.data?.source_id ||
          "",
      });

      showSnackbar("Suggestion approved. Indexing started.");
      await fetchSuggestion();
    } catch (err) {
      setError(getLearningError(err));
    } finally {
      setSubmitting("");
    }
  };

  // --------------------------------------------------
  // MOVE TO FEEDBACK HISTORY (behavior improvement / no learning needed)
  // --------------------------------------------------

  const handleMoveToHistory = () => {
    markMovedToHistory(id);
    flashSnackbar("Moved to Feedback history");
    navigate("/self-learning", { state: { tab: "Feedback history" } });
  };

  // --------------------------------------------------
  // REJECT
  // --------------------------------------------------

  const handleReject = async () => {
    if (submitting) return;

    try {
      setSubmitting("reject");
      setError("");

      await axios.post(
        `${config.BASE_URL}/learning/suggestions/${encodeURIComponent(
          id
        )}/reject`,
        null,
        { headers: headers() }
      );

      flashSnackbar("Suggestion rejected");
      navigate("/self-learning");
    } catch (err) {
      setError(getLearningError(err));
      setConfirmReject(false);
    } finally {
      setSubmitting("");
    }
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-100 text-zinc-500 dark:bg-[#09090B]">
        <Loader2 className="mr-2 animate-spin" size={20} />
        Loading suggestion...
      </div>
    );
  }

  if (!suggestion) {
    return (
      <div className="min-h-screen bg-zinc-100 p-6 dark:bg-[#09090B]">
        <button
          onClick={() => navigate("/self-learning")}
          className="mb-5 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300"
        >
          <ArrowLeft size={16} />
          Back to Self Learning
        </button>

        <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-600 dark:text-red-400">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          {error || "Suggestion not found."}
        </div>
      </div>
    );
  }

  const card =
    "rounded-xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#101012]";
  const label =
    "text-[10px] font-semibold uppercase tracking-wider text-zinc-500";
  const input =
    "w-full rounded-lg border border-black/[0.08] bg-transparent text-[13px] outline-none placeholder:text-zinc-500 focus:border-cyan-500/50 dark:border-white/[0.08]";

  // customer feedback
  const { rating: feedbackRating, text: feedbackText } =
    findFeedback(suggestion);

  // alternative questions pagination
  const altTotalPages = Math.max(
    1,
    Math.ceil(alternatives.length / ALT_PAGE_SIZE)
  );
  const altCurrentPage = Math.min(altPage, altTotalPages - 1);
  const altPageItems = alternatives
    .map((item, index) => ({ item, index }))
    .slice(
      altCurrentPage * ALT_PAGE_SIZE,
      altCurrentPage * ALT_PAGE_SIZE + ALT_PAGE_SIZE
    );
  const approvedAlternatives = toList(
    suggestion.approved_alternative_questions
  );
  const statusKbId = approvedInfo?.kbId || suggestion.knowledge_base_id || "";

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100">
      {snackbar}

      <main className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6 lg:p-7">
        {/* HEADER */}

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <button
              onClick={() => navigate("/self-learning")}
              className="mb-3 flex items-center gap-2 text-xs text-zinc-500 hover:text-cyan-500"
            >
              <ArrowLeft size={15} />
              Back to Self Learning
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold">Review Suggestion</h1>

              <span
                className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                  moved
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : statusBadgeClass(suggestion.status)
                }`}
              >
                {moved ? "Resolved" : statusLabel(suggestion.status)}
              </span>
            </div>

            <p className="mt-1 text-xs text-zinc-500">
              {typeLabel(suggestion.learning_type)} · Created{" "}
              {formatDateTime(suggestion.created_at)}
              {suggestion.reviewed_at
                ? ` · Reviewed ${formatDateTime(suggestion.reviewed_at)}`
                : ""}
            </p>
          </div>

          {isPending && (
            <button
              onClick={() => setConfirmReject(true)}
              disabled={Boolean(submitting)}
              className="flex h-9 items-center gap-2 rounded-lg border border-red-500/30 px-3 text-sm font-medium text-red-600 hover:bg-red-500/[0.06] disabled:opacity-50 dark:text-red-400"
            >
              <XCircle size={15} />
              Reject
            </button>
          )}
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

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* ------------------ AI SUGGESTION (READ ONLY) ------------------ */}

          <div className="space-y-5">
            <div className={card}>
              <p className={label}>User Feedback</p>

              {feedbackRating > 0 && (
                <div className="mt-2 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <Star
                      key={value}
                      size={16}
                      className={
                        value <= feedbackRating
                          ? "fill-amber-400 text-amber-400"
                          : "text-zinc-300 dark:text-zinc-600"
                      }
                    />
                  ))}
                </div>
              )}

              <p className="mt-2 whitespace-pre-wrap text-[13px] text-zinc-700 dark:text-zinc-300">
                {feedbackText || (feedbackRating > 0 ? "" : "--")}
              </p>
            </div>

            <div className={card}>
              <p className={label}>Original Question</p>
              <p className="mt-2 text-[14px] font-medium">
                {suggestion.question || "--"}
              </p>
            </div>

            <div className={card}>
              <p className={label}>Previous Answer</p>
              <p className="mt-2 whitespace-pre-wrap text-[13px] text-zinc-700 dark:text-zinc-300">
                {suggestion.previous_answer || "--"}
              </p>
            </div>

            <div className={card}>
              <p className={label}>AI Suggested Answer</p>
              <p className="mt-2 whitespace-pre-wrap text-[13px]">
                {getSuggestedAnswer(suggestion) || "--"}
              </p>
            </div>

            <div className={card}>
              <p className={label}>Reasoning</p>
              <p className="mt-2 whitespace-pre-wrap text-[13px] text-zinc-700 dark:text-zinc-300">
                {suggestion.reasoning || "--"}
              </p>
            </div>
          </div>

          {/* ------------------ APPROVAL / RESULT ------------------ */}

          <div className="space-y-5">
            {canApprove && (
              <div className={`${card} space-y-5`}>
                <h2 className="text-sm font-semibold">
                  Approve Knowledge
                </h2>

                {/* KNOWLEDGE BASE */}

                <div className="space-y-1.5">
                  <label className={label}>Knowledge Base</label>

                  <select
                    value={kbId}
                    onChange={(event) => setKbId(event.target.value)}
                    disabled={kbLoading || Boolean(submitting)}
                    className={`${input} h-10 px-3`}
                  >
                    <option value="">
                      {kbLoading
                        ? "Loading knowledge bases..."
                        : "Select a knowledge base"}
                    </option>

                    {kbOptions.map((kb) => (
                      <option key={kb.id} value={kb.id}>
                        {kb.name || kb.title || kb.id}
                      </option>
                    ))}
                  </select>

                  {!kbLoading && (
                    <p className="text-[11px] text-zinc-500">
                      {kbOptions.length === 0
                        ? "No active knowledge base available."
                        : kbOnlyAssigned
                        ? `Showing active knowledge bases assigned to ${
                            kbAgentName || "this agent"
                          }.`
                        : "Could not find the agent's assigned knowledge bases, so all active knowledge bases are shown."}
                    </p>
                  )}
                </div>

                {/* ANSWER */}

                <div className="space-y-1.5">
                  <label className={label}>Approved Answer</label>

                  <textarea
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    rows={5}
                    disabled={Boolean(submitting)}
                    className={`${input} resize-none p-3`}
                  />
                </div>

                {/* ALTERNATIVES */}

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className={label}>
                      Alternative Questions ({alternatives.length}/
                      {MAX_ALTERNATIVES})
                    </label>

                    <button
                      type="button"
                      onClick={addAlternative}
                      disabled={
                        alternatives.length >= MAX_ALTERNATIVES ||
                        Boolean(submitting)
                      }
                      className="flex items-center gap-1 text-xs text-cyan-600 disabled:opacity-40 dark:text-cyan-400"
                    >
                      <Plus size={13} />
                      Add
                    </button>
                  </div>

                  {alternatives.length === 0 && (
                    <p className="text-[12px] text-zinc-500">
                      No alternative questions.
                    </p>
                  )}

                  {altPageItems.map(({ item, index }) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        value={item}
                        onChange={(event) =>
                          updateAlternative(index, event.target.value)
                        }
                        disabled={Boolean(submitting)}
                        className={`${input} h-10 px-3`}
                      />

                      <button
                        type="button"
                        onClick={() => removeAlternative(index)}
                        disabled={Boolean(submitting)}
                        aria-label="Remove question"
                        className="rounded-lg p-2 text-zinc-400 hover:text-red-500 disabled:opacity-40"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}

                  {alternatives.length > ALT_PAGE_SIZE && (
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setAltPage(Math.max(0, altCurrentPage - 1))
                        }
                        disabled={altCurrentPage === 0}
                        className="flex items-center gap-1 text-xs text-cyan-600 disabled:opacity-40 dark:text-cyan-400"
                      >
                        <ChevronLeft size={14} />
                        Previous
                      </button>

                      <span className="text-xs text-zinc-500">
                        Page {altCurrentPage + 1} of {altTotalPages}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setAltPage(
                            Math.min(altTotalPages - 1, altCurrentPage + 1)
                          )
                        }
                        disabled={altCurrentPage >= altTotalPages - 1}
                        className="flex items-center gap-1 text-xs text-cyan-600 disabled:opacity-40 dark:text-cyan-400"
                      >
                        Next
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  )}
                </div>

                {/* REPLACE SOURCE (corrections only) */}

                {showReplace && (
                  <div className="space-y-1.5">
                    <label className={label}>
                      Replace Existing Source (optional)
                    </label>

                    <select
                      value={replaceSourceId}
                      onChange={(event) =>
                        setReplaceSourceId(event.target.value)
                      }
                      disabled={!kbId || Boolean(submitting)}
                      className={`${input} h-10 px-3`}
                    >
                      <option value="">
                        None - add as a new source
                      </option>

                      {kbSources.map((source) => (
                        <option key={source.id} value={source.id}>
                          {getSourceName(source)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <button
                  onClick={handleApprove}
                  disabled={Boolean(submitting) || kbLoading}
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-cyan-600 text-sm font-medium text-white hover:bg-cyan-700 disabled:opacity-50"
                >
                  {submitting === "approve" ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <CheckCircle2 size={15} />
                  )}
                  {submitting === "approve"
                    ? "Approving..."
                    : "Approve & Index"}
                </button>
              </div>
            )}

            {isPending && reviewOnly && (
              <div className={`${card} space-y-4`}>
                <h2 className="text-sm font-semibold">
                  {categoryTypeLabel(suggestion)}
                </h2>

                <p className="text-[13px] text-zinc-600 dark:text-zinc-300">
                  No knowledge base update is needed for this feedback. After
                  you have reviewed it, move it to Feedback history.
                </p>

                {moved ? (
                  <p className="text-[13px] text-emerald-600 dark:text-emerald-400">
                    This item is already in Feedback history.
                  </p>
                ) : (
                  <button
                    onClick={handleMoveToHistory}
                    className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-cyan-600 text-sm font-medium text-white hover:bg-cyan-700"
                  >
                    <History size={15} />
                    Move to Feedback History
                  </button>
                )}
              </div>
            )}

            {isPending && !eligible && !reviewOnly && (
              <div className={card}>
                <p className="text-[13px] text-zinc-600 dark:text-zinc-300">
                  Only knowledge correction and knowledge gap suggestions can
                  be approved into a knowledge base. You can still reject this
                  suggestion.
                </p>
              </div>
            )}

            {/* REVIEWED RESULT */}

            {!isPending && (
              <div className={`${card} space-y-4`}>
                <h2 className="text-sm font-semibold">
                  {status === "approved"
                    ? "Approved Knowledge"
                    : "Rejected"}
                </h2>

                {status === "approved" ? (
                  <>
                    <div>
                      <p className={label}>Approved Answer</p>
                      <p className="mt-2 whitespace-pre-wrap text-[13px]">
                        {suggestion.approved_answer || "--"}
                      </p>
                    </div>

                    <div>
                      <p className={label}>Approved Alternative Questions</p>

                      {approvedAlternatives.length === 0 ? (
                        <p className="mt-2 text-[13px] text-zinc-500">--</p>
                      ) : (
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px]">
                          {approvedAlternatives.map((item, index) => (
                            <li key={`${item}-${index}`}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="text-[13px] text-zinc-500">
                    This suggestion was rejected. The knowledge base was not
                    updated.
                  </p>
                )}
              </div>
            )}

            {/* INDEXING STATUS (after approval) */}

            {status === "approved" &&
              (statusKbId ? (
                <IndexingStatus
                  knowledgeBaseId={statusKbId}
                  sourceId={approvedInfo?.sourceId}
                />
              ) : (
                <div className={card}>
                  <p className="text-[13px] text-zinc-500">
                    The knowledge base for this approval was not returned by
                    the backend, so indexing status cannot be shown here.
                    Check the knowledge base sources page.
                  </p>
                </div>
              ))}
          </div>
        </section>
      </main>

      <ConfirmDialog
        isOpen={confirmReject}
        title="Reject this suggestion?"
        description="The knowledge base will not be updated."
        confirmLabel="Reject"
        isLoading={submitting === "reject"}
        onConfirm={handleReject}
        onClose={() => {
          if (!submitting) setConfirmReject(false);
        }}
      />
    </div>
  );
}
