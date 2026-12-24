import React, { useEffect, useState } from "react";
import whatsappApi from "../whatsapp/whatsappApi";

const STYLES = {
  Sent: "bg-sky-500/10 text-sky-600",
  Delivered: "bg-emerald-500/10 text-emerald-600",
  Read: "bg-violet-500/10 text-violet-600",
  Failed: "bg-red-500/10 text-red-600",
  "Awaiting Confirmation": "bg-amber-500/10 text-amber-600",
};
const RECEIPTS = { sent: "Sent", delivered: "Delivered", read: "Read", failed: "Failed" };

function statusOf(r) {
  if (RECEIPTS[r.delivery_status]) return RECEIPTS[r.delivery_status];
  return ["rejected", "cancelled", "failed"].includes(r.status) ? "Failed" : "Awaiting Confirmation";
}

async function fetchAll() {
  const items = [];
  for (let offset = 0; ; offset += 100) {
    const { data } = await whatsappApi.history({ history_scope: "production", limit: 100, offset });
    if (data.schema_ready === false) throw new Error("Delivery history not ready");
    items.push(...(data.items || []));
    if (!data.items?.length || items.length >= data.total) return items;
  }
}

// Returns { byCall, loading, failed }. Refreshes every 30 seconds.
export function useWhatsAppDeliveries() {
  const [state, setState] = useState({ byCall: {}, loading: true, failed: false });

  useEffect(() => {
    let active = true;
    let timer;
    const load = async () => {
      try {
        const byCall = {};
        for (const item of await fetchAll()) {
          if (item.call_id) (byCall[item.call_id] ||= []).push(item);
        }
        if (active) setState({ byCall, loading: false, failed: false });
      } catch {
        if (active) setState((s) => ({ ...s, loading: false, failed: true }));
      }
      if (active) timer = setTimeout(load, 30000);
    };
    load();
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  return state;
}

export function WhatsAppStatus({ deliveries, callId }) {
  const records = deliveries.byCall[callId];
  if (!records) {
    const text = deliveries.loading ? "Loading..." : deliveries.failed ? "Status unavailable" : "No notification record";
    return <span className="text-[11px] text-zinc-500">{text}</span>;
  }
  return (
    <span className="flex flex-col items-start gap-1">
      {records.map((r) => {
        const label = statusOf(r);
        const tip = [
          r.delivery_status_at && new Date(r.delivery_status_at).toLocaleString(),
          r.error,
          !r.receipt_tracked && "Receipt not tracked",
        ].filter(Boolean).join(" | ");
        return (
          <span key={r.request_id} title={tip} className="text-[10px]">
            <span className="text-zinc-500">{r.recipient_masked} </span>
            <span className={"rounded-md px-1.5 py-0.5 font-semibold " + STYLES[label]}>{label}</span>
          </span>
        );
      })}
    </span>
  );
}