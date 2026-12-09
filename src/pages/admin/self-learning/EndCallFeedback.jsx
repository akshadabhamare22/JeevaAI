import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Loader2, AlertCircle, X } from "lucide-react";

import config from "../../../config/Config";
import { kbAuthHeaders } from "../knowledgebase/hooks/kbAuth";

import CallFeedbackModal from "./CallFeedbackModal";
import { extractItems } from "./learningUtils";

const RETRY_MS = 2000;
const MAX_TRIES = 6;

// ============================================================
// END-OF-CALL FEEDBACK
// Shown right after a (test) call is ended or cut.
//
// target = { sessionId, callId?, agentId?, startedAt? }
//
// 1. Uses the call id if the session API already gave it.
// 2. Otherwise finds the just-finished call in GET /calls
//    (matching session_id, else the newest call of this agent
//    that started after the test began).
// 3. Opens the same feedback form used in Call History.
// ============================================================

export default function EndCallFeedback({ target, onClose }) {
  const navigate = useNavigate();

  const [phase, setPhase] = useState("resolving"); // resolving | ready | missing
  const [call, setCall] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const findCall = async () => {
      if (target?.callId) {
        return { id: target.callId };
      }

      const params = {
        limit: 10,
        offset: 0,
        sort_by: "time",
        order: "desc",
        period: "today",
      };

      if (target?.agentId) params.agent_id = target.agentId;

      const response = await axios.get(`${config.BASE_URL}/calls`, {
        params,
        headers: { Accept: "*/*", ...kbAuthHeaders() },
      });

      const items = extractItems(response.data);

      const bySession = items.find(
        (item) =>
          target?.sessionId &&
          String(item.session_id || "") === String(target.sessionId)
      );

      if (bySession) return bySession;

      // Newest call that started after the test began (1 min of clock tolerance)
      const since = (target?.startedAt || 0) - 60000;

      return (
        items.find((item) => {
          const started = new Date(item.started_at || 0).getTime();
          return !target?.startedAt || started >= since;
        }) || null
      );
    };

    const run = async () => {
      for (let attempt = 0; attempt < MAX_TRIES; attempt += 1) {
        try {
          const found = await findCall();

          if (cancelled) return;

          // Prefer a finished call; keep waiting while it is still closing
          const status = String(found?.status || "completed").toLowerCase();

          if (found?.id && (status === "completed" || attempt === MAX_TRIES - 1)) {
            setCall(found);
            setPhase("ready");
            return;
          }
        } catch {
          if (cancelled) return;
        }

        await new Promise((resolve) => setTimeout(resolve, RETRY_MS));

        if (cancelled) return;
      }

      if (!cancelled) setPhase("missing");
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [target]);

  // --------------------------------------------------
  // FEEDBACK FORM
  // --------------------------------------------------

  if (phase === "ready" && call) {
    return (
      <CallFeedbackModal call={call} onClose={onClose} skipLabel="Skip" />
    );
  }

  // --------------------------------------------------
  // PREPARING
  // --------------------------------------------------

  if (phase === "resolving") {
    return (
      <div className="fixed bottom-6 right-6 z-[200] flex items-center gap-3 rounded-xl border border-black/[0.06] bg-white px-4 py-3 text-sm shadow-2xl dark:border-white/[0.08] dark:bg-[#101012] dark:text-zinc-100">
        <Loader2 size={16} className="animate-spin text-cyan-500" />
        Preparing call feedback...
        <button
          onClick={onClose}
          aria-label="Skip feedback"
          className="ml-2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
        >
          <X size={15} />
        </button>
      </div>
    );
  }

  // --------------------------------------------------
  // CALL RECORD NOT FOUND
  // --------------------------------------------------

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-black/[0.06] bg-white p-6 shadow-2xl dark:border-white/[0.08] dark:bg-[#101012]">
        <div className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-500" />
          <p>
            The call record is not ready yet. You can give feedback anytime
            from All Calls History once the call appears there.
          </p>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="h-9 rounded-lg border border-black/[0.08] px-4 text-sm dark:border-white/[0.08] dark:text-zinc-200"
          >
            Close
          </button>

          <button
            onClick={() => navigate("/calls")}
            className="h-9 rounded-lg bg-cyan-600 px-4 text-sm font-medium text-white hover:bg-cyan-700"
          >
            Open Call History
          </button>
        </div>
      </div>
    </div>
  );
}