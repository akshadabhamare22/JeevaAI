import React, { useEffect, useState } from "react";
import { Braces, Globe, Info, Phone, Plus, Trash2 } from "lucide-react";
import api, { errorText } from "../phone-numbers/smartfloApi";

const input = "h-9 w-full min-w-0 rounded-lg border border-black/10 bg-transparent px-3 text-xs outline-none focus:border-cyan-500 dark:border-white/10 dark:bg-[#09090B]";
const card = "rounded-xl border border-black/[0.08] p-4 dark:border-white/[0.08]";

const toObject = (rows) => {
  const out = {};
  for (const { key, value } of rows) {
    const name = key.trim();
    if (!name && !value) continue;
    if (!/^[A-Za-z_]\w{0,63}$/.test(name)) throw new Error("Keys may use letters, numbers and underscore only.");
    out[name] = value;
  }
  return out;
};

function Rows({ title, rows, setRows, note }) {
  const change = (i, field, value) => setRows(rows.map((r, n) => (n === i ? { ...r, [field]: value } : r)));
  return (
    <div className={card}>
      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
        <Braces size={12} /> {title}
      </p>
      {note && <p className="mt-1 text-[11px] text-zinc-500">{note}</p>}
      {rows.map((row, i) => (
        <div key={i} className="mt-2 flex items-center gap-2">
          <input className={input} placeholder="Key" aria-label={title + " key"} value={row.key} onChange={(e) => change(i, "key", e.target.value)} />
          <input className={input} placeholder="Value" aria-label={title + " value"} value={row.value} onChange={(e) => change(i, "value", e.target.value)} />
          <button type="button" aria-label="Remove" onClick={() => setRows(rows.filter((_, n) => n !== i))}>
            <Trash2 size={14} className="text-zinc-500" />
          </button>
        </div>
      ))}
      <button type="button" disabled={rows.length >= 32} onClick={() => setRows([...rows, { key: "", value: "" }])}
        className="mt-3 flex items-center gap-1.5 rounded-lg border border-black/10 px-4 py-2 text-xs font-medium dark:border-white/10">
        <Plus size={13} /> Add
      </button>
    </div>
  );
}

export default function PhoneCallTest({ agentId, webError, onStartWeb }) {
  const [tab, setTab] = useState("web");
  const [vars, setVars] = useState([]);
  const [meta, setMeta] = useState([]);
  const [numbers, setNumbers] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("+91");
  const [busy, setBusy] = useState(false);
  const [call, setCall] = useState(null);
  const [text, setText] = useState("");

  useEffect(() => {
    if (tab !== "phone") return;
    api.get("/phone-numbers", { params: { provider: "smartflo", is_active: true } })
      .then(({ data }) => setNumbers((data.items || []).filter((n) => n.agent_test_ready)))
      .catch((e) => setText(errorText(e)));
  }, [tab]);

  useEffect(() => {
    if (!call?.call_id || ["completed", "failed", "uncertain"].includes(call.status)) return;
    const timer = setTimeout(async () => {
      try {
        const { data } = await api.get("/calls/" + call.call_id);
        setCall((c) => ({ ...c, status: data.status }));
      } catch {
        setCall((c) => ({ ...c }));
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [call]);

  async function start() {
    setText("");
    try {
      const metadata = toObject(meta);
      if (tab === "web") return onStartWeb(metadata);
      setBusy(true);
      const { data } = await api.post("/outbound/call", {
        purpose: "agent_test", agent_id: agentId, phone_number_id: from, to_number: to,
        prompt_variables: toObject(vars), metadata: { source: "agent_builder", ...metadata },
      });
      setCall(data);
      if (data.status === "uncertain") setText("Pending verification. The call may already be queued, so do not redial.");
    } catch (e) {
      setText(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const web = tab === "web";
  const active = call && !["completed", "failed", "uncertain"].includes(call.status);
  const disabled = !agentId || (!web && (busy || active || !from || !/^\+\d{10,15}$/.test(to)));

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="grid grid-cols-2 rounded-xl border border-black/[0.08] p-0.5 dark:border-white/[0.08]">
        {[["web", "Web Call", Globe], ["phone", "Phone Call", Phone]].map(([key, label, Icon]) => (
          <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}
            className={"flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold " +
              (tab === key ? "bg-black/[0.06] dark:bg-white/[0.07]" : "text-zinc-500")}>
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {web ? (
        <p className={card + " flex items-center gap-2 !py-3 text-[11px] text-zinc-500"}>
          <Info size={13} className="shrink-0 text-cyan-500" /> Please note memory is not supported in Webcall.
        </p>
      ) : (
        <div className={card + " space-y-2"}>
          <select className={input} value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From number">
            <option value="">{numbers.length ? "From number" : "No eligible Smartflo number"}</option>
            {numbers.map((n) => <option key={n.id} value={n.id}>{n.number}</option>)}
          </select>
          <input className={input} value={to} inputMode="tel" aria-label="To number"
            onChange={(e) => setTo("+" + e.target.value.replace(/\D/g, ""))} />
        </div>
      )}

      <Rows title="Prompt variables" rows={vars} setRows={setVars}
        note={web ? "Used for Phone Call only. Web Call uses the saved values." : undefined} />
      <Rows title="Metadata" rows={meta} setRows={setMeta} />

      <div className="mt-auto space-y-2">
        {!agentId && <p className="text-[11px] text-amber-500">Save the agent first to enable testing.</p>}
        {!web && call && <p className="text-[11px]">Status: {call.status}</p>}
        {(text || (web && webError)) && <p role="alert" className="whitespace-pre-wrap text-[11px] text-red-500">{text || webError}</p>}
        <button type="button" onClick={start} disabled={disabled}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-50">
          {web ? <Globe size={15} /> : <Phone size={15} />} {web ? "Start Web Call" : "Start Phone Call"}
        </button>
      </div>
    </div>
  );
}
