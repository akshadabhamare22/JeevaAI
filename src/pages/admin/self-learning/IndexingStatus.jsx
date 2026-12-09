import React, { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  CheckCircle2,
  Loader2,
  RefreshCw,
  AlertCircle,
  Database,
} from "lucide-react";

import config from "../../../config/Config";
import { kbAuthHeaders } from "../knowledgebase/hooks/kbAuth";

import {
  extractItems,
  getLearningError,
  getSourceName,
  normalizeIndexStatus,
} from "./learningUtils";

const POLL_MS = 5000;
const MAX_POLLS = 24; // ~2 minutes

// ============================================================
// KNOWLEDGE INDEXING STATUS
// GET /knowledge-bases/{kb_id}/sources
// Success is shown only when the backend reports it.
// ============================================================

export default function IndexingStatus({ knowledgeBaseId, sourceId }) {
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const pollCount = useRef(0);

  const fetchSources = useCallback(
    async (silent = false) => {
      if (!knowledgeBaseId) return [];

      try {
        if (!silent) setLoading(true);
        setError("");

        const response = await axios.get(
          `${config.BASE_URL}/knowledge-bases/${knowledgeBaseId}/sources`,
          { headers: { Accept: "*/*", ...kbAuthHeaders() } }
        );

        const items = extractItems(response.data);
        setSources(items);
        return items;
      } catch (err) {
        setError(getLearningError(err));
        return [];
      } finally {
        setLoading(false);
      }
    },
    [knowledgeBaseId]
  );

  // Show the approved source if we know it, otherwise the newest sources.
  const shown = (() => {
    const exact = sourceId
      ? sources.filter((item) => String(item.id) === String(sourceId))
      : [];

    if (exact.length > 0) return exact;

    return [...sources]
      .sort(
        (a, b) =>
          new Date(b.created_at || 0).getTime() -
          new Date(a.created_at || 0).getTime()
      )
      .slice(0, 3);
  })();

  const states = shown.map((item) => normalizeIndexStatus(item.status));
  const hasFailed = states.includes("failed");
  const stillProcessing = states.includes("processing");
  const confirmed =
    shown.length > 0 && !hasFailed && !stillProcessing;
  const shouldPoll = stillProcessing || (!loading && shown.length === 0);

  // Initial load + polling while indexing is in progress
  useEffect(() => {
    pollCount.current = 0;
    fetchSources();
  }, [fetchSources]);

  useEffect(() => {
    if (!shouldPoll || pollCount.current >= MAX_POLLS) return undefined;

    const timer = window.setTimeout(() => {
      pollCount.current += 1;
      fetchSources(true);
    }, POLL_MS);

    return () => window.clearTimeout(timer);
  }, [shouldPoll, sources, fetchSources]);

  const handleRefresh = () => {
    pollCount.current = 0;
    fetchSources();
  };

  return (
    <div className="rounded-xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#101012]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Database size={15} />
          Knowledge Indexing Status
        </h2>

        <button
          onClick={handleRefresh}
          disabled={loading}
          className="flex h-8 items-center gap-2 rounded-lg border border-black/[0.08] px-3 text-xs disabled:opacity-50 dark:border-white/[0.08]"
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          Refresh status
        </button>
      </div>

      {error && (
        <div className="mb-3 flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/[0.06] p-3 text-xs text-red-600 dark:text-red-400">
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      {loading && sources.length === 0 ? (
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <Loader2 size={14} className="animate-spin" />
          Checking indexing status...
        </div>
      ) : shown.length === 0 ? (
        <p className="text-xs text-zinc-500">
          No source found yet. Use Refresh status in a few seconds.
        </p>
      ) : (
        <div className="space-y-2">
          {shown.map((item) => {
            const state = normalizeIndexStatus(item.status);

            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.06] px-3 py-2.5 dark:border-white/[0.08]"
              >
                <p className="min-w-0 truncate text-[13px]">
                  {getSourceName(item)}
                </p>

                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-semibold uppercase ${
                    state === "indexed"
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : state === "failed"
                      ? "bg-red-500/10 text-red-600 dark:text-red-400"
                      : "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                  }`}
                >
                  {state === "processing" && (
                    <Loader2 size={11} className="animate-spin" />
                  )}
                  {item.status || "processing"}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {confirmed && (
        <p className="mt-3 flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 size={14} />
          Indexing confirmed by the backend.
        </p>
      )}

      {stillProcessing && (
        <p className="mt-3 text-xs text-zinc-500">
          Indexing is in progress. This updates automatically.
        </p>
      )}

      {hasFailed && (
        <p className="mt-3 text-xs text-red-600 dark:text-red-400">
          Indexing failed for this source. Check the knowledge base sources.
        </p>
      )}
    </div>
  );
}
