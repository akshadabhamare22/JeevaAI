import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Bot, Coins, PhoneCall, PhoneOff, X } from "lucide-react";
import notificationsApi from "./notificationsApi";

const ICONS = { call_completed: PhoneCall, call_failed: PhoneOff, agent_created: Bot, credits_updated: Coins };
const COLORS = { success: "text-emerald-500", error: "text-red-500", warning: "text-amber-500", info: "text-cyan-500" };

export default function NotificationBell({ className }) {
  const navigate = useNavigate();
  const box = useRef(null);
  const running = useRef(false);
  const alive = useRef(true);
  const failures = useRef(0);
  const retryAt = useRef(0);
  const live = useRef(false);
  const [open, setOpen] = useState(false);
  const [feed, setFeed] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (force) => {
    if (running.current || (!force && Date.now() < retryAt.current)) return;
    running.current = true;
    try {
      const { data } = await notificationsApi.list();
      failures.current = 0;
      retryAt.current = 0;
      if (alive.current) {
        setFeed(data);
        setError("");
      }
    } catch (e) {
      failures.current += 1;
      if (e.response?.status === 503) retryAt.current = Date.now() + Math.min(failures.current * 60000, 300000);
      if (alive.current) setError("Notifications are temporarily unavailable.");
    } finally {
      running.current = false;
    }
  }, []);

  useEffect(() => {
    alive.current = true;
    const poll = () => !document.hidden && !live.current && load();
    const onCall = (e) => {
      live.current = Boolean(e.detail?.live);
      poll();
    };
    poll();
    const timer = setInterval(poll, 60000);
    window.addEventListener("jeeva-call-state", onCall);
    document.addEventListener("visibilitychange", poll);
    return () => {
      alive.current = false;
      clearInterval(timer);
      window.removeEventListener("jeeva-call-state", onCall);
      document.removeEventListener("visibilitychange", poll);
    };
  }, [load]);

  useEffect(() => {
    if (!open) return;
    load(true);
    const outside = (e) => !box.current?.contains(e.target) && setOpen(false);
    const escape = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, load]);

  async function mutate(action) {
    setBusy(true);
    try {
      await action();
      // Wait for any poll in flight so the refresh is not skipped.
      while (running.current) await new Promise((r) => setTimeout(r, 200));
      await load(true);
    } catch (e) {
      if (e.response?.status === 404) await load(true);
      else setError("That action failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function openItem(n) {
    if (!n.is_read) await mutate(() => notificationsApi.read(n.id));
    setOpen(false);
    if (n.target_type === "call") navigate("/calls/" + n.target_id);
    else if (n.target_type === "agent") navigate("/agents");
    else navigate("/billing");
  }

  const items = feed?.items || [];
  const unread = feed?.unread_count || 0;
  const action = "text-[11px] font-medium text-cyan-600 disabled:opacity-40";

  return (
    <div className="sm:relative" ref={box}>
      <button type="button" aria-label="Notifications" aria-expanded={open} onClick={() => setOpen(!open)}
        className={className}>
        <Bell size={17} />
        {unread > 0 && (
          <span className="absolute right-1 top-1 rounded-full bg-cyan-500 px-1 text-[9px] font-bold text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-2 top-full z-50 mt-2 w-[340px] max-w-[calc(100vw-1rem)] rounded-xl border border-black/10 bg-white shadow-xl sm:right-0 dark:border-white/10 dark:bg-[#15161a]">
          <div className="flex items-center justify-between gap-3 border-b border-black/5 px-4 py-3 dark:border-white/5">
            <p className="text-[13px] font-semibold">Notifications</p>
            <div className="flex gap-3">
              <button type="button" className={action} disabled={busy || !unread}
                onClick={() => mutate(notificationsApi.readAll)}>Mark all read</button>
              <button type="button" className={action} disabled={busy || !items.length}
                onClick={() => mutate(notificationsApi.clearAll)}>Clear all</button>
            </div>
          </div>
          {error && <p role="alert" className="px-4 py-2 text-[11px] text-red-500">{error}</p>}
          <div className="max-h-96 overflow-y-auto">
            {!feed && !error && <p className="p-6 text-center text-[12px] text-zinc-500">Loading...</p>}
            {feed && !items.length && <p className="p-6 text-center text-[12px] text-zinc-500">All caught up!</p>}
            {items.map((n) => {
              const Icon = ICONS[n.type] || Bell;
              return (
                <div key={n.id} className={"flex gap-2 px-4 py-3 " + (n.is_read ? "" : "bg-cyan-500/[0.07]")}>
                  <button type="button" disabled={busy} onClick={() => openItem(n)} className="flex min-w-0 flex-1 gap-3 text-left">
                    <Icon size={15} className={"mt-0.5 shrink-0 " + (COLORS[n.severity] || COLORS.info)} />
                    <span className="min-w-0">
                      <span className="block text-[12px] font-semibold">{n.title}</span>
                      <span className="block text-[11px] text-zinc-500">{n.message}</span>
                      <span className="block text-[10px] text-zinc-400">{new Date(n.created_at).toLocaleString()}</span>
                    </span>
                  </button>
                  <button type="button" aria-label="Clear notification" disabled={busy}
                    onClick={() => mutate(() => notificationsApi.clear(n.id))} className="self-start text-zinc-400">
                    <X size={13} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}