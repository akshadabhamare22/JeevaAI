import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import axios from "axios";
import config from "../../../../config/Config";
import { kbAuthHeaders } from "../hooks/kbAuth";

// ============================================================
// DELETE KNOWLEDGE BASE  (confirm popup)
// DELETE /api/v1/knowledge-bases/{knowledge_base_id}
// No request body is required.
// ============================================================

export default function DeleteKnowledgeBase({
  knowledgeBaseId,
  knowledgeBaseName,
  onClose,
  onDeleted,
}) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  // Close with the Escape key (unless a delete is running)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !deleting && onClose) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deleting, onClose]);

  const handleDelete = async () => {
    if (!knowledgeBaseId) {
      setError("Knowledge Base ID is missing.");
      return;
    }

    try {
      setDeleting(true);
      setError("");

      const response = await axios.delete(
        `${config.BASE_URL}/knowledge-bases/${knowledgeBaseId}`,
        {
          headers: {
            Accept: "*/*",
            ...kbAuthHeaders(),
          },
        }
      );

      if (onDeleted) onDeleted(response.data);
      if (onClose) onClose();
    } catch (err) {
      console.error("Delete Knowledge Base Error:", err);

      const message =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        "Failed to delete knowledge base.";

      setError(
        Array.isArray(message)
          ? message
              .map((item) =>
                typeof item === "string" ? item : item?.msg || "Validation error"
              )
              .join(", ")
          : String(message)
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-kb-title"
    >
      {/* OVERLAY */}
      <div
        className="absolute inset-0 bg-black/60"
        onClick={deleting ? undefined : onClose}
      />

      {/* POPUP */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[512px] rounded-xl bg-white p-6 shadow-2xl dark:bg-[#101012] dark:ring-1 dark:ring-white/[0.08]"
      >
        <h3
          id="delete-kb-title"
          className="text-[17px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          Delete Knowledge Base?
        </h3>

        <p className="mt-3 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          This will permanently remove{" "}
          <span className="font-bold text-zinc-900 dark:text-zinc-100">
            {knowledgeBaseName || "this knowledge base"}
          </span>{" "}
          and all its sources. This action cannot be undone.
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-red-500/20 bg-red-500/[0.06] px-3 py-2.5">
            <p className="text-xs font-medium text-red-600 dark:text-red-400">
              {error}
            </p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/[0.1] dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/[0.05]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex min-w-[120px] items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {deleting ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Deleting...
              </>
            ) : (
              "Delete Forever"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}