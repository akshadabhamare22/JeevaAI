// // import React, { useEffect, useRef, useState } from "react";
// // import axios from "axios";
// // import { Star, X, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

// // import config from "../../../config/Config";
// // import { kbAuthHeaders } from "../knowledgebase/hooks/kbAuth";
// // import { getLearningError, unwrap } from "./learningUtils";

// // // ============================================================
// // // CALL FEEDBACK MODAL
// // // Used from Call History and right after a test call ends.
// // //
// // // Submit:
// // //   1. POST /learning/feedback
// // //   2. POST /learning/feedback/{feedback_id}/analyze
// // // ============================================================

// // export default function CallFeedbackModal({ call, onClose }) {
// //   // Use the real completed call id (not a live session id)
// //   const callId = call?.id;

// //   const [rating, setRating] = useState(0);
// //   const [hoverRating, setHoverRating] = useState(0);
// //   const [feedback, setFeedback] = useState("");
// //   const [submitting, setSubmitting] = useState(false);
// //   const [submitted, setSubmitted] = useState(false);
// //   const [error, setError] = useState("");

// //   // Remembers saved feedback, so a retry does not submit it twice
// //   const feedbackIdRef = useRef("");

// //   useEffect(() => {
// //     const handleEscape = (event) => {
// //       if (event.key === "Escape" && !submitting) onClose();
// //     };

// //     document.addEventListener("keydown", handleEscape);
// //     return () => document.removeEventListener("keydown", handleEscape);
// //   }, [submitting, onClose]);

// //   const handleSubmit = async () => {
// //     if (submitting || submitted) return;

// //     if (rating < 1) {
// //       setError("Please select a rating from 1 to 5 stars.");
// //       return;
// //     }

// //     if (!feedback.trim()) {
// //       setError("Please describe what went wrong or right in this call.");
// //       return;
// //     }

// //     const options = { headers: { Accept: "*/*", ...kbAuthHeaders() } };

// //     try {
// //       setSubmitting(true);
// //       setError("");

// //       if (!feedbackIdRef.current) {
// //         const response = await axios.post(
// //           `${config.BASE_URL}/learning/feedback`,
// //           { call_id: callId, rating, feedback: feedback.trim() },
// //           options
// //         );

// //         const data = unwrap(response.data);
// //         const newId =
// //           data?.id || data?.feedback_id || response.data?.feedback_id;

// //         if (!newId) {
// //           setError("Feedback saved, but no feedback ID was returned.");
// //           return;
// //         }

// //         feedbackIdRef.current = String(newId);
// //       }

// //       await axios.post(
// //         `${config.BASE_URL}/learning/feedback/${encodeURIComponent(
// //           feedbackIdRef.current
// //         )}/analyze`,
// //         null,
// //         options
// //       );

// //       setSubmitted(true);
// //     } catch (err) {
// //       const message = getLearningError(err);
// //       setError(
// //         feedbackIdRef.current
// //           ? `Feedback saved, but analysis failed: ${message}. Click Submit to retry.`
// //           : message
// //       );
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   const activeStars = hoverRating || rating;

// //   return (
// //     <div
// //       className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
// //       role="dialog"
// //       aria-modal="true"
// //       onMouseDown={(event) => {
// //         if (event.target === event.currentTarget && !submitting) onClose();
// //       }}
// //     >
// //       <div className="w-full max-w-lg rounded-2xl border border-black/[0.06] bg-white p-6 shadow-2xl dark:border-white/[0.08] dark:bg-[#101012]">
// //         {/* HEADER */}
// //         <div className="mb-5 flex items-start justify-between gap-3">
// //           <div>
// //             <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
// //               Call Feedback
// //             </h2>
// //             <p className="mt-1 text-xs text-zinc-500">Call ID: {callId}</p>
// //           </div>

// //           <button
// //             type="button"
// //             onClick={onClose}
// //             disabled={submitting}
// //             aria-label="Close"
// //             className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 disabled:opacity-40 dark:hover:bg-white/[0.05]"
// //           >
// //             <X size={18} />
// //           </button>
// //         </div>

// //         {error && (
// //           <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/[0.06] p-3 text-xs text-red-600 dark:text-red-400">
// //             <AlertCircle size={14} className="mt-0.5 shrink-0" />
// //             <p className="flex-1">{error}</p>
// //           </div>
// //         )}

// //         {submitted ? (
// //           <div className="space-y-5">
// //             <div className="flex items-start gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] p-3 text-sm text-emerald-600 dark:text-emerald-400">
// //               <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
// //               <p>Feedback Submitted Successfully</p>
// //             </div>

// //             <div className="flex justify-end">
// //               <button
// //                 type="button"
// //                 onClick={onClose}
// //                 className="h-9 rounded-lg bg-cyan-600 px-4 text-sm font-medium text-white hover:bg-cyan-700"
// //               >
// //                 Close
// //               </button>
// //             </div>
// //           </div>
// //         ) : (
// //           <div className="space-y-5">
// //             <div>
// //               <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
// //                 Rating
// //               </label>

// //               <div className="mt-2 flex gap-1">
// //                 {[1, 2, 3, 4, 5].map((value) => (
// //                   <button
// //                     key={value}
// //                     type="button"
// //                     onClick={() => setRating(value)}
// //                     onMouseEnter={() => setHoverRating(value)}
// //                     onMouseLeave={() => setHoverRating(0)}
// //                     aria-label={`${value} star${value > 1 ? "s" : ""}`}
// //                     className="p-1"
// //                   >
// //                     <Star
// //                       size={28}
// //                       className={
// //                         value <= activeStars
// //                           ? "fill-amber-400 text-amber-400"
// //                           : "text-zinc-300 dark:text-zinc-600"
// //                       }
// //                     />
// //                   </button>
// //                 ))}
// //               </div>
// //             </div>

// //             <div>
// //               <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
// //                 Feedback
// //               </label>

// //               <textarea
// //                 value={feedback}
// //                 onChange={(event) => setFeedback(event.target.value)}
// //                 rows={4}
// //                 disabled={submitting}
// //                 placeholder="e.g. Incorrect pickup and drop information."
// //                 className="mt-2 w-full resize-none rounded-lg border border-black/[0.08] bg-transparent p-3 text-[13px] outline-none placeholder:text-zinc-500 focus:border-cyan-500/50 dark:border-white/[0.08]"
// //               />
// //             </div>

// //             <div className="flex justify-end gap-2">
// //               <button
// //                 type="button"
// //                 onClick={onClose}
// //                 disabled={submitting}
// //                 className="h-9 rounded-lg border border-black/[0.08] px-4 text-sm disabled:opacity-50 dark:border-white/[0.08]"
// //               >
// //                 Skip
// //               </button>

// //               <button
// //                 type="button"
// //                 onClick={handleSubmit}
// //                 disabled={submitting}
// //                 className="flex h-9 items-center gap-2 rounded-lg bg-cyan-600 px-4 text-sm font-medium text-white hover:bg-cyan-700 disabled:opacity-50"
// //               >
// //                 {submitting && <Loader2 size={15} className="animate-spin" />}
// //                 {submitting ? "Submitting..." : "Submit"}
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }




// import React, { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import { Star, X, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

// import config from "../../../config/Config";
// import { kbAuthHeaders } from "../knowledgebase/hooks/kbAuth";
// import { getLearningError, unwrap } from "./learningUtils";

// // ============================================================
// // CALL FEEDBACK MODAL
// // Used from Call History and right after a test call ends.
// //
// // Submit:
// //   1. POST /learning/feedback
// //   2. POST /learning/feedback/{feedback_id}/analyze
// // ============================================================

// export default function CallFeedbackModal({ call, onClose }) {
//   // Use the real completed call id (not a live session id)
//   const callId = call?.id;

//   const [rating, setRating] = useState(0);
//   const [hoverRating, setHoverRating] = useState(0);
//   const [feedback, setFeedback] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//   const [submitted, setSubmitted] = useState(false);
//   const [error, setError] = useState("");

//   // Remembers saved feedback, so a retry does not submit it twice
//   const feedbackIdRef = useRef("");

//   useEffect(() => {
//     const handleEscape = (event) => {
//       if (event.key === "Escape" && !submitting) onClose();
//     };

//     document.addEventListener("keydown", handleEscape);
//     return () => document.removeEventListener("keydown", handleEscape);
//   }, [submitting, onClose]);

//   const handleSubmit = async () => {
//     if (submitting || submitted) return;

//     if (rating < 1) {
//       setError("Please select a rating from 1 to 5 stars.");
//       return;
//     }

//     if (!feedback.trim()) {
//       setError("Please describe what went wrong or right in this call.");
//       return;
//     }

//     const options = { headers: { Accept: "*/*", ...kbAuthHeaders() } };

//     try {
//       setSubmitting(true);
//       setError("");

//       if (!feedbackIdRef.current) {
//         const response = await axios.post(
//           `${config.BASE_URL}/learning/feedback`,
//           { call_id: callId, rating, feedback: feedback.trim() },
//           options
//         );

//         const data = unwrap(response.data);
//         const newId =
//           data?.id || data?.feedback_id || response.data?.feedback_id;

//         if (!newId) {
//           setError("Feedback saved, but no feedback ID was returned.");
//           return;
//         }

//         feedbackIdRef.current = String(newId);
//       }

//       // AI analyzes the feedback + transcript internally.
//       // The customer never sees the result, so a failure here is only logged.
//       try {
//         await axios.post(
//           `${config.BASE_URL}/learning/feedback/${encodeURIComponent(
//             feedbackIdRef.current
//           )}/analyze`,
//           null,
//           options
//         );
//       } catch (analyzeError) {
//         console.error("Feedback analysis failed:", getLearningError(analyzeError));
//       }

//       setSubmitted(true);
//     } catch (err) {
//       setError(getLearningError(err));
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const activeStars = hoverRating || rating;

//   return (
//     <div
//       className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
//       role="dialog"
//       aria-modal="true"
//       onMouseDown={(event) => {
//         if (event.target === event.currentTarget && !submitting) onClose();
//       }}
//     >
//       <div className="w-full max-w-lg rounded-2xl border border-black/[0.06] bg-white p-6 shadow-2xl dark:border-white/[0.08] dark:bg-[#101012]">
//         {/* HEADER */}
//         <div className="mb-5 flex items-start justify-between gap-3">
//           <div>
//             <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
//               Call Feedback
//             </h2>
//             <p className="mt-1 text-xs text-zinc-500">Call ID: {callId}</p>
//           </div>

//           <button
//             type="button"
//             onClick={onClose}
//             disabled={submitting}
//             aria-label="Close"
//             className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 disabled:opacity-40 dark:hover:bg-white/[0.05]"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {error && (
//           <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/[0.06] p-3 text-xs text-red-600 dark:text-red-400">
//             <AlertCircle size={14} className="mt-0.5 shrink-0" />
//             <p className="flex-1">{error}</p>
//           </div>
//         )}

//         {submitted ? (
//           <div className="space-y-5">
//             <div className="flex items-start gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] p-3 text-sm text-emerald-600 dark:text-emerald-400">
//               <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
//               <p>Thank you for your feedback! We appreciate your time.</p>
//             </div>

//             <div className="flex justify-end">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="h-9 rounded-lg bg-cyan-600 px-4 text-sm font-medium text-white hover:bg-cyan-700"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         ) : (
//           <div className="space-y-5">
//             <div>
//               <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
//                 Rating
//               </label>

//               <div className="mt-2 flex gap-1">
//                 {[1, 2, 3, 4, 5].map((value) => (
//                   <button
//                     key={value}
//                     type="button"
//                     onClick={() => setRating(value)}
//                     onMouseEnter={() => setHoverRating(value)}
//                     onMouseLeave={() => setHoverRating(0)}
//                     aria-label={`${value} star${value > 1 ? "s" : ""}`}
//                     className="p-1"
//                   >
//                     <Star
//                       size={28}
//                       className={
//                         value <= activeStars
//                           ? "fill-amber-400 text-amber-400"
//                           : "text-zinc-300 dark:text-zinc-600"
//                       }
//                     />
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
//                 Feedback
//               </label>

//               <textarea
//                 value={feedback}
//                 onChange={(event) => setFeedback(event.target.value)}
//                 rows={4}
//                 disabled={submitting}
//                 placeholder="e.g. Incorrect pickup and drop information."
//                 className="mt-2 w-full resize-none rounded-lg border border-black/[0.08] bg-transparent p-3 text-[13px] outline-none placeholder:text-zinc-500 focus:border-cyan-500/50 dark:border-white/[0.08]"
//               />
//             </div>

//             <div className="flex justify-end gap-2">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 disabled={submitting}
//                 className="h-9 rounded-lg border border-black/[0.08] px-4 text-sm disabled:opacity-50 dark:border-white/[0.08]"
//               >
//                 Skip
//               </button>

//               <button
//                 type="button"
//                 onClick={handleSubmit}
//                 disabled={submitting}
//                 className="flex h-9 items-center gap-2 rounded-lg bg-cyan-600 px-4 text-sm font-medium text-white hover:bg-cyan-700 disabled:opacity-50"
//               >
//                 {submitting && <Loader2 size={15} className="animate-spin" />}
//                 {submitting ? "Submitting..." : "Submit"}
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }





import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Star, X, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

import config from "../../../config/Config";
import { kbAuthHeaders } from "../knowledgebase/hooks/kbAuth";
import { getLearningError, unwrap } from "./learningUtils";

// ============================================================
// CALL FEEDBACK MODAL
// Used from Call History and right after a test call ends.
//
// Submit:
//   1. POST /learning/feedback
//   2. POST /learning/feedback/{feedback_id}/analyze (background, not awaited)
// ============================================================

export default function CallFeedbackModal({ call, onClose }) {
  // Use the real completed call id (not a live session id)
  const callId = call?.id;

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Remembers saved feedback, so a retry does not submit it twice
  const feedbackIdRef = useRef("");

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && !submitting) onClose();
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [submitting, onClose]);

  const handleSubmit = async () => {
    if (submitting || submitted) return;

    if (rating < 1) {
      setError("Please select a rating from 1 to 5 stars.");
      return;
    }

    if (!feedback.trim()) {
      setError("Please describe what went wrong or right in this call.");
      return;
    }

    const options = { headers: { Accept: "*/*", ...kbAuthHeaders() } };

    try {
      setSubmitting(true);
      setError("");

      if (!feedbackIdRef.current) {
        const response = await axios.post(
          `${config.BASE_URL}/learning/feedback`,
          { call_id: callId, rating, feedback: feedback.trim() },
          options
        );

        const data = unwrap(response.data);
        const newId =
          data?.id || data?.feedback_id || response.data?.feedback_id;

        if (!newId) {
          setError("Feedback saved, but no feedback ID was returned.");
          return;
        }

        feedbackIdRef.current = String(newId);
      }

      // Feedback is saved -> thank the customer right away.
      // AI analysis (feedback + transcript) runs in the background,
      // so the customer never waits for it. One retry if it fails.
      const analyzeUrl = `${config.BASE_URL}/learning/feedback/${encodeURIComponent(
        feedbackIdRef.current
      )}/analyze`;

      axios.post(analyzeUrl, null, options).catch(() =>
        axios.post(analyzeUrl, null, options).catch((analyzeError) => {
          console.error(
            "Feedback analysis failed:",
            getLearningError(analyzeError)
          );
        })
      );

      setSubmitted(true);
    } catch (err) {
      setError(getLearningError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const activeStars = hoverRating || rating;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !submitting) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border border-black/[0.06] bg-white p-6 shadow-2xl dark:border-white/[0.08] dark:bg-[#101012]">
        {/* HEADER */}
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Call Feedback
            </h2>
            <p className="mt-1 text-xs text-zinc-500">Call ID: {callId}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close"
            className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 disabled:opacity-40 dark:hover:bg-white/[0.05]"
          >
            <X size={18} />
          </button>
        </div>

        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/[0.06] p-3 text-xs text-red-600 dark:text-red-400">
            <AlertCircle size={14} className="mt-0.5 shrink-0" />
            <p className="flex-1">{error}</p>
          </div>
        )}

        {submitted ? (
          <div className="space-y-5">
            <div className="flex items-start gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] p-3 text-sm text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
              <p>Thank you for your feedback! We appreciate your time.</p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="h-9 rounded-lg bg-cyan-600 px-4 text-sm font-medium text-white hover:bg-cyan-700"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Rating
              </label>

              <div className="mt-2 flex gap-1">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    onMouseEnter={() => setHoverRating(value)}
                    onMouseLeave={() => setHoverRating(0)}
                    aria-label={`${value} star${value > 1 ? "s" : ""}`}
                    className="p-1"
                  >
                    <Star
                      size={28}
                      className={
                        value <= activeStars
                          ? "fill-amber-400 text-amber-400"
                          : "text-zinc-300 dark:text-zinc-600"
                      }
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Feedback
              </label>

              <textarea
                value={feedback}
                onChange={(event) => setFeedback(event.target.value)}
                rows={4}
                disabled={submitting}
                placeholder="e.g. Incorrect pickup and drop information."
                className="mt-2 w-full resize-none rounded-lg border border-black/[0.08] bg-transparent p-3 text-[13px] outline-none placeholder:text-zinc-500 focus:border-cyan-500/50 dark:border-white/[0.08]"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="h-9 rounded-lg border border-black/[0.08] px-4 text-sm disabled:opacity-50 dark:border-white/[0.08]"
              >
                Skip
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="flex h-9 items-center gap-2 rounded-lg bg-cyan-600 px-4 text-sm font-medium text-white hover:bg-cyan-700 disabled:opacity-50"
              >
                {submitting && <Loader2 size={15} className="animate-spin" />}
                {submitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}