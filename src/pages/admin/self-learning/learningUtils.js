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
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.suggestions)) return data.suggestions;
  if (Array.isArray(data?.sources)) return data.sources;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.items)) return data.data.items;
  return [];
};

export const unwrap = (data) =>
  data?.suggestion || data?.data?.suggestion || data?.data || data;

// The AI suggested answer: tolerate a few likely field names / nesting.
export const getSuggestedAnswer = (suggestion) => {
  const candidates = [
    suggestion?.suggested_answer,
    suggestion?.ai_suggested_answer,
    suggestion?.suggestedAnswer,
    suggestion?.proposed_answer,
    suggestion?.suggestion?.suggested_answer,
    suggestion?.suggestion?.answer,
    suggestion?.suggested?.answer,
  ];

  const found = candidates.find(
    (value) => typeof value === "string" && value.trim()
  );

  return found || "";
};

export const getSuggestionId = (suggestion) =>
  suggestion?.id || suggestion?.suggestion_id || "";

export const toList = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item ?? "")).filter(Boolean);
  }

  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item ?? "")).filter(Boolean);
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

// Only knowledge correction / knowledge gap can be approved into a KB.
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
  const value = String(kb?.status || "active").toLowerCase();
  return !["inactive", "disabled", "deleted", "archived", "failed"].includes(
    value
  );
};

export const getAssignedKbIds = (agent) => {
  if (!agent) return [];

  const kbObject =
    agent.knowledge_base && typeof agent.knowledge_base === "object"
      ? agent.knowledge_base
      : {};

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
        typeof item === "string"
          ? item
          : item?.id || item?.knowledge_base_id || item?.kb_id || "";

      if (id) ids.push(String(id));
    });
  });

  return Array.from(new Set(ids));
};

export const getSourceName = (source) =>
  source?.name ||
  source?.title ||
  source?.filename ||
  source?.file_name ||
  source?.url ||
  source?.id ||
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