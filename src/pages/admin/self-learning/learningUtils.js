// // ============================================================
// // SELF LEARNING - SHARED HELPERS (no API calls here)
// // ============================================================

// export const STATUS_TABS = ["Pending", "Approved", "Rejected"];

// // ------------------------------------------------------------
// // ERRORS
// // ------------------------------------------------------------

// export const getLearningError = (error) => {
//     const response = error && error.response;
//     const data = response && response.data;
//     const detail = data && data.detail;

//     if (typeof detail === "string") return detail;

//     if (Array.isArray(detail)) {
//         return detail
//             .map((item) => (item && item.msg) || "Validation error")
//             .join(", ");
//     }

//     return (
//         (data && data.message) ||
//         (error && error.message) ||
//         "Something went wrong. Please try again."
//     );
// };

// // ------------------------------------------------------------
// // RESPONSE SHAPES
// // ------------------------------------------------------------

// export const extractItems = (data) => {
//     if (Array.isArray(data)) return data;
//     if (data && Array.isArray(data.items)) return data.items;
//     if (data && Array.isArray(data.suggestions)) return data.suggestions;
//     if (data && Array.isArray(data.sources)) return data.sources;
//     if (data && Array.isArray(data.data)) return data.data;
//     if (data && data.data && Array.isArray(data.data.items)) return data.data.items;
//     return [];
// };

// export const unwrap = (data) =>
//     (data && data.suggestion) || (data && data.data && data.data.suggestion) || (data && data.data) || data;

// // The AI suggested answer: tolerate a few likely field names / nesting.
// export const getSuggestedAnswer = (suggestion) => {
//     const candidates = [
//         suggestion && suggestion.suggested_answer,
//         suggestion && suggestion.ai_suggested_answer,
//         suggestion && suggestion.suggestedAnswer,
//         suggestion && suggestion.proposed_answer,
//         suggestion && suggestion.suggestion && suggestion.suggestion.suggested_answer,
//         suggestion && suggestion.suggestion && suggestion.suggestion.answer,
//         suggestion && suggestion.suggested && suggestion.suggested.answer,
//     ];

//     const found = candidates.find(
//         (value) => typeof value === "string" && value.trim()
//     );

//     return found || "";
// };

// export const getSuggestionId = (suggestion) =>
//     (suggestion && suggestion.id) || (suggestion && suggestion.suggestion_id) || "";

// export const toList = (value) => {
//     if (Array.isArray(value)) {
//         return value.map((item) => String(item !== null && item !== undefined ? item : "")).filter(Boolean);
//     }

//     if (typeof value === "string" && value.trim()) {
//         try {
//             const parsed = JSON.parse(value);
//             if (Array.isArray(parsed)) {
//                 return parsed.map((item) => String(item !== null && item !== undefined ? item : "")).filter(Boolean);
//             }
//         } catch {
//             /* not JSON - fall through to line split */
//         }

//         return value
//             .split("\n")
//             .map((line) => line.trim())
//             .filter(Boolean);
//     }

//     return [];
// };

// // ------------------------------------------------------------
// // STATUS
// // ------------------------------------------------------------

// export const normalizeStatus = (status) => {
//     const value = String(status || "").toLowerCase();

//     if (value.includes("approv")) return "approved";
//     if (value.includes("reject")) return "rejected";

//     return "pending";
// };

// export const statusBadgeClass = (status) => {
//     switch (normalizeStatus(status)) {
//         case "approved":
//             return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
//         case "rejected":
//             return "bg-red-500/10 text-red-600 dark:text-red-400";
//         default:
//             return "bg-amber-500/10 text-amber-600 dark:text-amber-400";
//     }
// };

// export const statusLabel = (status) => {
//     const value = normalizeStatus(status);
//     return value.charAt(0).toUpperCase() + value.slice(1);
// };

// // ------------------------------------------------------------
// // LEARNING TYPE
// // ------------------------------------------------------------

// const normalizeType = (type) =>
//     String(type || "")
//     .toLowerCase()
//     .trim()
//     .replace(/[\s-]+/g, "_");

// export const typeLabel = (type) => {
//     const value = normalizeType(type);
//     if (!value) return "--";

//     return value
//         .split("_")
//         .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//         .join(" ");
// };

// // Knowledge gap / knowledge correction / behavior improvement can be reviewed and approved.
// export const isKnowledgeEligible = (type) => {
//     const value = normalizeType(type);
//     if (!value) return true; // type not sent - let the backend decide

//     return (
//         value === "knowledge_correction" ||
//         value === "knowledge_gap" ||
//         value === "behavior_improvement"
//     );
// };

// export const isCorrectionType = (type) =>
//     normalizeType(type) === "knowledge_correction";

// // ------------------------------------------------------------
// // KNOWLEDGE BASE / SOURCES
// // ------------------------------------------------------------

// export const isKbActive = (kb) => {
//     const value = String((kb && kb.status) || "active").toLowerCase();
//     return !["inactive", "disabled", "deleted", "archived", "failed"].includes(
//         value
//     );
// };

// export const getAssignedKbIds = (agent) => {
//     if (!agent) return [];

//     const kbObject =
//         agent.knowledge_base && typeof agent.knowledge_base === "object" ?
//         agent.knowledge_base : {};

//     const candidates = [
//         agent.knowledge_bases,
//         kbObject.knowledge_base_ids,
//         kbObject.knowledge_bases,
//         agent.knowledge_base_ids,
//         agent.knowledge_base_id,
//         typeof agent.knowledge_base === "string" ? agent.knowledge_base : null,
//     ];

//     const ids = [];

//     candidates.forEach((candidate) => {
//         if (!candidate) return;

//         const list = Array.isArray(candidate) ? candidate : [candidate];

//         list.forEach((item) => {
//             const id =
//                 typeof item === "string" ?
//                 item :
//                 (item && item.id) || (item && item.knowledge_base_id) || (item && item.kb_id) || "";

//             if (id) ids.push(String(id));
//         });
//     });

//     return Array.from(new Set(ids));
// };

// export const getSourceName = (source) =>
//     (source && source.name) ||
//     (source && source.title) ||
//     (source && source.filename) ||
//     (source && source.file_name) ||
//     (source && source.url) ||
//     (source && source.id) ||
//     "Source";

// // "indexed" | "failed" | "processing"
// export const normalizeIndexStatus = (status) => {
//     const value = String(status || "").toLowerCase();

//     if (
//         ["completed", "complete", "ready", "indexed", "active", "success"].includes(
//             value
//         )
//     ) {
//         return "indexed";
//     }

//     if (["failed", "error", "errored"].includes(value)) return "failed";

//     return "processing";
// };

// // ------------------------------------------------------------
// // DATES
// // ------------------------------------------------------------

// export const formatDateTime = (value) => {
//     if (!value) return "--";

//     const date = new Date(value);
//     if (Number.isNaN(date.getTime())) return "--";

//     return date.toLocaleString(undefined, {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//         hour: "2-digit",
//         minute: "2-digit",
//     });
// };

// // ------------------------------------------------------------
// // REVIEW CATEGORY  (decided by the backend's AI analysis)
// //   knowledge -> Pending / Approved / Rejected tabs
// //                (knowledge gap, knowledge correction, behavior improvement)
// //   technical -> other issue types (history only)
// //   none      -> "No learning needed" (history only, never Pending)
// //   unknown   -> analysis result not available yet
// // ------------------------------------------------------------

// export const getItemType = (item) =>
//     (item && item.learning_type) ||
//     (item && item.analysis && item.analysis.learning_type) ||
//     (item && item.analysis_result && item.analysis_result.learning_type) ||
//     (item && item.type) ||
//     (item && item.category) ||
//     "";

// export const getCategory = (item) => {
//     const value = String(getItemType(item) || "")
//         .toLowerCase()
//         .trim()
//         .replace(/[\s-]+/g, "_");

//     if (!value) {
//         if ((item && item.needs_learning === false) || (item && item.learning_needed === false)) {
//             return "none";
//         }
//         return "unknown";
//     }

//     if (
//         value === "knowledge_gap" ||
//         value === "knowledge_correction" ||
//         value === "behavior_improvement"
//     ) {
//         return "knowledge";
//     }

//     if (
//         value.includes("no_learning") ||
//         value.includes("not_needed") ||
//         value.includes("no_action") ||
//         value === "none" ||
//         value === "ok"
//     ) {
//         return "none";
//     }

//     // pronunciation / recognition / any other technical issue
//     return "technical";
// };

// export const categoryTypeLabel = (item) => {
//     const category = getCategory(item);

//     if (category === "none") return "No learning needed";
//     if (category === "unknown") return "Analyzing";

//     return typeLabel(getItemType(item));
// };







// ============================================================
// SELF LEARNING - SHARED HELPERS (no API calls here)
// ============================================================

export const STATUS_TABS = ["Pending", "Approved", "Rejected"];

// ------------------------------------------------------------
// ERRORS
// ------------------------------------------------------------

export const getLearningError = (error) => {
    const response = error && error.response;
    const data = response && response.data;
    const detail = data && data.detail;

    if (typeof detail === "string") return detail;

    if (Array.isArray(detail)) {
        return detail
            .map((item) => (item && item.msg) || "Validation error")
            .join(", ");
    }

    return (
        (data && data.message) ||
        (error && error.message) ||
        "Something went wrong. Please try again."
    );
};

// ------------------------------------------------------------
// RESPONSE SHAPES
// ------------------------------------------------------------

export const extractItems = (data) => {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;
    if (data && Array.isArray(data.suggestions)) return data.suggestions;
    if (data && Array.isArray(data.sources)) return data.sources;
    if (data && Array.isArray(data.data)) return data.data;
    if (data && data.data && Array.isArray(data.data.items)) return data.data.items;
    return [];
};

export const unwrap = (data) =>
    (data && data.suggestion) || (data && data.data && data.data.suggestion) || (data && data.data) || data;

// The AI suggested answer: tolerate a few likely field names / nesting.
export const getSuggestedAnswer = (suggestion) => {
    const candidates = [
        suggestion && suggestion.suggested_answer,
        suggestion && suggestion.ai_suggested_answer,
        suggestion && suggestion.suggestedAnswer,
        suggestion && suggestion.proposed_answer,
        suggestion && suggestion.suggestion && suggestion.suggestion.suggested_answer,
        suggestion && suggestion.suggestion && suggestion.suggestion.answer,
        suggestion && suggestion.suggested && suggestion.suggested.answer,
    ];

    const found = candidates.find(
        (value) => typeof value === "string" && value.trim()
    );

    return found || "";
};

export const getSuggestionId = (suggestion) =>
    (suggestion && suggestion.id) || (suggestion && suggestion.suggestion_id) || "";

export const toList = (value) => {
    if (Array.isArray(value)) {
        return value.map((item) => String(item !== null && item !== undefined ? item : "")).filter(Boolean);
    }

    if (typeof value === "string" && value.trim()) {
        try {
            const parsed = JSON.parse(value);
            if (Array.isArray(parsed)) {
                return parsed.map((item) => String(item !== null && item !== undefined ? item : "")).filter(Boolean);
            }
        } catch {
            /* not JSON - fall through to line split */
        }

        return value
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean);
    }

    return [];
};

// ------------------------------------------------------------
// STATUS
// ------------------------------------------------------------

export const normalizeStatus = (status) => {
    const value = String(status || "").toLowerCase();

    if (value.includes("approv")) return "approved";
    if (value.includes("reject")) return "rejected";

    return "pending";
};

export const statusBadgeClass = (status) => {
    switch (normalizeStatus(status)) {
        case "approved":
            return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
        case "rejected":
            return "bg-red-500/10 text-red-600 dark:text-red-400";
        default:
            return "bg-amber-500/10 text-amber-600 dark:text-amber-400";
    }
};

export const statusLabel = (status) => {
    const value = normalizeStatus(status);
    return value.charAt(0).toUpperCase() + value.slice(1);
};

// ------------------------------------------------------------
// LEARNING TYPE
// ------------------------------------------------------------

const normalizeType = (type) =>
    String(type || "")
    .toLowerCase()
    .trim()
    .replace(/[\s-]+/g, "_");

export const typeLabel = (type) => {
    const value = normalizeType(type);
    if (!value) return "--";

    return value
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

// Only knowledge gap / knowledge correction can be approved into a knowledge base.
export const isKnowledgeEligible = (type) => {
    const value = normalizeType(type);
    if (!value) return true; // type not sent - let the backend decide

    return value === "knowledge_correction" || value === "knowledge_gap";
};

export const isCorrectionType = (type) =>
    normalizeType(type) === "knowledge_correction";

// ------------------------------------------------------------
// KNOWLEDGE BASE / SOURCES
// ------------------------------------------------------------

export const isKbActive = (kb) => {
    const value = String((kb && kb.status) || "active").toLowerCase();
    return !["inactive", "disabled", "deleted", "archived", "failed"].includes(
        value
    );
};

export const getAssignedKbIds = (agent) => {
    if (!agent) return [];

    const kbObject =
        agent.knowledge_base && typeof agent.knowledge_base === "object" ?
        agent.knowledge_base : {};

    const candidates = [
        agent.knowledge_bases,
        kbObject.knowledge_base_ids,
        kbObject.knowledge_bases,
        agent.knowledge_base_ids,
        agent.knowledge_base_id,
        typeof agent.knowledge_base === "string" ? agent.knowledge_base : null,
    ];

    const ids = [];

    candidates.forEach((candidate) => {
        if (!candidate) return;

        const list = Array.isArray(candidate) ? candidate : [candidate];

        list.forEach((item) => {
            const id =
                typeof item === "string" ?
                item :
                (item && item.id) || (item && item.knowledge_base_id) || (item && item.kb_id) || "";

            if (id) ids.push(String(id));
        });
    });

    return Array.from(new Set(ids));
};

export const getSourceName = (source) =>
    (source && source.name) ||
    (source && source.title) ||
    (source && source.filename) ||
    (source && source.file_name) ||
    (source && source.url) ||
    (source && source.id) ||
    "Source";

// "indexed" | "failed" | "processing"
export const normalizeIndexStatus = (status) => {
    const value = String(status || "").toLowerCase();

    if (
        ["completed", "complete", "ready", "indexed", "active", "success"].includes(
            value
        )
    ) {
        return "indexed";
    }

    if (["failed", "error", "errored"].includes(value)) return "failed";

    return "processing";
};

// ------------------------------------------------------------
// DATES
// ------------------------------------------------------------

export const formatDateTime = (value) => {
    if (!value) return "--";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "--";

    return date.toLocaleString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

// ------------------------------------------------------------
// REVIEW CATEGORY  (decided by the backend's AI analysis)
//   knowledge -> Pending / Approved / Rejected tabs
//                (knowledge gap, knowledge correction, behavior improvement)
//   technical -> other issue types (history only)
//   none      -> "No learning needed" (history only, never Pending)
//   unknown   -> analysis result not available yet
// ------------------------------------------------------------

export const getItemType = (item) =>
    (item && item.learning_type) ||
    (item && item.analysis && item.analysis.learning_type) ||
    (item && item.analysis_result && item.analysis_result.learning_type) ||
    (item && item.type) ||
    (item && item.category) ||
    "";

export const getCategory = (item) => {
    const value = String(getItemType(item) || "")
        .toLowerCase()
        .trim()
        .replace(/[\s-]+/g, "_");

    if (!value) {
        if ((item && item.needs_learning === false) || (item && item.learning_needed === false)) {
            return "none";
        }
        return "unknown";
    }

    if (
        value === "knowledge_gap" ||
        value === "knowledge_correction" ||
        value === "behavior_improvement"
    ) {
        return "knowledge";
    }

    if (
        value.includes("no_learning") ||
        value.includes("not_needed") ||
        value.includes("no_action") ||
        value === "none" ||
        value === "ok"
    ) {
        return "none";
    }

    // pronunciation / recognition / any other technical issue
    return "technical";
};

export const categoryTypeLabel = (item) => {
    const category = getCategory(item);

    if (category === "none") return "No learning needed";
    if (category === "unknown") return "Analyzing";

    return typeLabel(getItemType(item));
};

// ------------------------------------------------------------
// REVIEW-ONLY ITEMS (Behavior improvement / No learning needed)
// They have no knowledge base step. The admin just moves them to
// "Feedback history". This is remembered in this browser.
// ------------------------------------------------------------

const MOVED_KEY = "jeeva_self_learning_moved_to_history";

export const isReviewOnly = (item) =>
    normalizeType(getItemType(item)) === "behavior_improvement" ||
    getCategory(item) === "none";

export const getMovedIds = () => {
    try {
        const stored = JSON.parse(localStorage.getItem(MOVED_KEY) || "[]");
        return Array.isArray(stored) ? stored.map(String) : [];
    } catch {
        return [];
    }
};

export const markMovedToHistory = (id) => {
    try {
        const ids = getMovedIds();
        const value = String(id);

        if (!ids.includes(value)) {
            localStorage.setItem(MOVED_KEY, JSON.stringify([...ids, value]));
        }
    } catch {
        /* storage not available - ignore */
    }
};