import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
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
  STATUS_TABS,
  extractItems,
  formatDateTime,
  getLearningError,
  getSuggestionId,
  statusBadgeClass,
  statusLabel,
  typeLabel,
} from "./learningUtils";

// ============================================================
// SELF LEARNING DASHBOARD
// GET /learning/suggestions  ->  Pending / Approved / Rejected
// ============================================================

export default function SuggestionsList() {
  const navigate = useNavigate();
  const { snackbar } = useSnackbar();

  const [suggestions, setSuggestions] = useState([]);
  const [activeTab, setActiveTab] = useState("Pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSuggestions = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${config.BASE_URL}/learning/suggestions`,
        { headers: { Accept: "*/*", ...kbAuthHeaders() } }
      );

      setSuggestions(extractItems(response.data));
    } catch (err) {
      setError(getLearningError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSuggestions();
  }, [fetchSuggestions]);

  const counts = useMemo(() => {
    const result = { Pending: 0, Approved: 0, Rejected: 0 };

    suggestions.forEach((item) => {
      result[statusLabel(item.status)] += 1;
    });

    return result;
  }, [suggestions]);

  const visible = useMemo(
    () =>
      suggestions.filter(
        (item) => statusLabel(item.status) === activeTab
      ),
    [suggestions, activeTab]
  );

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
            onClick={fetchSuggestions}
            disabled={loading}
            className="flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] bg-white px-3 text-sm disabled:opacity-50 dark:border-white/[0.08] dark:bg-[#101012]"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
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

        {/* TABS */}

        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => (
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
            <div className="min-w-[900px]">
              <div className="grid grid-cols-[3fr_1.3fr_1fr_1.3fr_40px] border-b border-black/[0.06] px-5 py-3 dark:border-white/[0.06]">
                {["Question", "Type", "Status", "Created", ""].map(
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
                    No {activeTab.toLowerCase()} suggestions
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Submit feedback on a completed call to generate one
                  </p>
                </div>
              ) : (
                visible.map((item) => {
                  const id = getSuggestionId(item);

                  return (
                    <div
                      key={id}
                      role="button"
                      tabIndex={0}
                      onClick={() => navigate(`/self-learning/${id}`)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          navigate(`/self-learning/${id}`);
                        }
                      }}
                      className="grid w-full cursor-pointer grid-cols-[3fr_1.3fr_1fr_1.3fr_40px] items-center border-b border-black/[0.04] px-5 py-4 text-left transition last:border-0 hover:bg-black/[0.02] dark:border-white/[0.04] dark:hover:bg-white/[0.02]"
                    >
                      <span className="flex min-w-0 items-center gap-3 pr-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                          <Brain size={15} />
                        </span>
                        <span className="truncate text-[13px] font-medium">
                          {item.question || "--"}
                        </span>
                      </span>

                      <span className="pr-3 text-[12px] text-zinc-600 dark:text-zinc-300">
                        {typeLabel(item.learning_type)}
                      </span>

                      <span>
                        <span
                          className={`rounded-md px-2 py-1 text-[10px] font-semibold ${statusBadgeClass(
                            item.status
                          )}`}
                        >
                          {statusLabel(item.status)}
                        </span>
                      </span>

                      <span className="text-[11px] text-zinc-500">
                        {formatDateTime(item.created_at)}
                      </span>

                      <ChevronRight size={16} className="text-zinc-400" />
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
