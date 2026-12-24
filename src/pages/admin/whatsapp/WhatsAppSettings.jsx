import React, { useEffect, useState } from "react";
import { Loader2, MessageCircle, Plus, Trash2 } from "lucide-react";
import whatsappApi from "./whatsappApi";
import { getIntegrationApiError } from "../integrations/integrationsApi";
import agentsApi from "../agents/agentsApi";
import WhatsAppTools from "./WhatsAppTools";

// Only these fields are accepted by PUT /integrations/whatsapp.
const EMPTY = {
  enabled: false, send_enabled: false, recipients_opted_in: false, agent_scope: "all",
  agent_ids: null, channels: ["web"], test_phone_number_id: "", api_version: "",
  test_sender_confirmed: false, mode: "template", template_name: "agni_call_summary",
  template_language: "en_US",
};
const box = "rounded-2xl border border-black/[0.06] bg-white p-5 dark:border-white/[0.08] dark:bg-[#101012]";
const input = "h-10 w-full rounded-lg border border-black/10 bg-white px-3 text-[13px] outline-none focus:border-cyan-500 dark:border-white/10 dark:bg-[#09090B]";
const button = "rounded-lg border border-black/10 px-4 py-2 text-[13px] font-medium disabled:opacity-50 dark:border-white/10";
const primary = "rounded-lg bg-[#275982] px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-50";

const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

function Section({ title, children }) {
  return (
    <fieldset className="space-y-2 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
      <legend className="pr-2 text-[13px] font-semibold">{title}</legend>
      {children}
    </fieldset>
  );
}

function Check({ label, type = "checkbox", ...props }) {
  return (
    <label className="flex items-center gap-2 text-[13px]">
      <input type={type} {...props} />
      {label}
    </label>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="block space-y-1 text-[12px]">
      {label}
      <input className={input} {...props} />
    </label>
  );
}

export default function WhatsAppSettings() {
  const [open, setOpen] = useState(false);
  const [info, setInfo] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [rows, setRows] = useState([]);
  const [token, setToken] = useState("");
  const [agents, setAgents] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const setRow = (index, key, value) =>
    setRows((list) => list.map((r, i) => (i === index ? { ...r, [key]: value } : r)));

  async function load() {
    setError("");
    try {
      const { data } = await whatsappApi.get();
      setInfo(data);
      setForm(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, data[k] ?? EMPTY[k]])));
      setRows((data.recipients || []).map((n) => ({ phone: "+" + n, optIn: Boolean(data.recipients_opted_in) })));
      setToken("");
    } catch (e) {
      setInfo(null);
      setError(getIntegrationApiError(e));
    }
  }

  useEffect(() => {
    load();
    agentsApi.getAll()
      .then((data) => setAgents(Array.isArray(data) ? data : data?.items || []))
      .catch((e) => setError("Could not load agents: " + getIntegrationApiError(e)));
  }, []);

  async function run(action, done) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await action();
      await load();
      setMessage(done);
    } catch (e) {
      setError(getIntegrationApiError(e));
    } finally {
      setBusy(false);
    }
  }

  function save(event) {
    event.preventDefault();
    const phones = rows.map((r) => r.phone);
    const senderChanged = form.test_phone_number_id !== (info.test_phone_number_id || "");
    let problem = "";
    if (phones.some((p) => !/^\+[1-9]\d{7,14}$/.test(p))) problem = "Enter each number with + and country code.";
    else if (new Set(phones).size !== phones.length) problem = "The same number is added twice.";
    else if (phones.length > 5) problem = "The test sender allows at most 5 recipients.";
    else if (rows.some((r) => !r.optIn)) problem = "Confirm opt-in for every recipient.";
    else if (form.enabled && !phones.length) problem = "Add at least one recipient.";
    else if (!form.channels.length) problem = "Select at least one call type.";
    else if (form.agent_scope === "selected" && !form.agent_ids?.length) problem = "Select at least one agent.";
    else if (form.api_version && !/^v\d{1,3}\.\d{1,3}$/.test(form.api_version)) problem = "API version must look like the one in Meta API Setup, such as v23.0.";
    else if (form.send_enabled && !(form.enabled && form.test_sender_confirmed && form.test_phone_number_id && form.api_version))
      problem = "Real sending needs notifications on, Phone Number ID, API version and test sender confirmation.";
    else if (form.send_enabled && !token && (!info.has_access_token || senderChanged)) problem = "Enter the access token.";
    if (problem) return setError(problem);

    const payload = {
      ...form,
      destination_type: "individual",
      group_ids: [],
      sender_type: "test",
      recipients: phones,
      recipients_opted_in: phones.length > 0,
      agent_ids: form.agent_scope === "selected" ? form.agent_ids : null,
      test_phone_number_id: form.test_phone_number_id || null,
      api_version: form.api_version || null,
    };
    if (token) payload.access_token = token;
    run(() => whatsappApi.save(payload), "Settings saved.");
  }

  const configured = Boolean(info?.configured);
  const production = info?.sender_type === "production";
  const phoneReady = Boolean(info?.capabilities?.channels?.phone?.available);
  const selected = form.agent_ids || [];

  return (
    <section className={box}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <MessageCircle size={20} className="text-emerald-500" />
          <div>
            <h2 className="text-[15px] font-semibold">WhatsApp</h2>
            <p className="text-[12px] text-zinc-500">
              {configured ? "Configured" : "Not configured"}. Sends call summaries to your team.
            </p>
          </div>
        </div>
        <button type="button" className={button} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close settings" : "Notification settings"}
        </button>
      </div>

      {open && (
        <div className="mt-5 space-y-4 border-t border-black/[0.06] pt-5 dark:border-white/[0.08]">
          {error && (
            <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-[12px] text-red-600">
              {error} {!info && <button type="button" className="underline" onClick={load}>Try again</button>}
            </p>
          )}
          {message && <p role="status" className="text-[12px] text-emerald-600">{message}</p>}

          {production && (
            <p className="text-[12px] text-amber-600">A production sender is configured. It can't be edited from this page.</p>
          )}

          {info && !production && (
            <form className="space-y-5" onSubmit={save}>
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Meta test Phone Number ID" inputMode="numeric" value={form.test_phone_number_id}
                  onChange={(e) => set("test_phone_number_id", e.target.value.replace(/\D/g, ""))} />
                <Field label="Graph API version" value={form.api_version}
                  onChange={(e) => set("api_version", e.target.value.trim())} />
                <Field label={info.has_access_token ? "Access token (leave blank to keep)" : "Access token"}
                  type="password" autoComplete="new-password" value={token}
                  onChange={(e) => setToken(e.target.value.trim())} />
                <Field label="Approved template name" value={form.template_name}
                  onChange={(e) => set("template_name", e.target.value.trim())} />
                <Field label="Template language" value={form.template_language}
                  onChange={(e) => set("template_language", e.target.value.trim())} />
              </div>
              <Check label="This is Meta's test number" checked={form.test_sender_confirmed}
                onChange={(e) => set("test_sender_confirmed", e.target.checked)} />
              <Check label="Turn on WhatsApp notifications" checked={form.enabled}
                onChange={(e) => set("enabled", e.target.checked)} />
              <Check label="Really send messages (off means dry run)" checked={form.send_enabled}
                onChange={(e) => set("send_enabled", e.target.checked)} />

              <Section title="Recipients">
                {rows.map((row, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex gap-2">
                      <input className={input} value={row.phone} aria-label="Phone number" inputMode="tel"
                        onChange={(e) => setRow(i, "phone", "+" + e.target.value.replace(/\D/g, ""))} />
                      <button type="button" aria-label="Remove recipient"
                        onClick={() => setRows(rows.filter((_, n) => n !== i))}><Trash2 size={16} /></button>
                    </div>
                    <Check label="This person agreed to receive WhatsApp messages" checked={row.optIn}
                      onChange={(e) => setRow(i, "optIn", e.target.checked)} />
                  </div>
                ))}
                <button type="button" className={button + " flex items-center gap-1"} disabled={rows.length >= 5}
                  onClick={() => setRows([...rows, { phone: "+91", optIn: false }])}>
                  <Plus size={14} /> Add recipient
                </button>
              </Section>

              <Section title="Agents">
                <Check type="radio" name="scope" label="All agents, including new ones" checked={form.agent_scope === "all"}
                  onChange={() => set("agent_scope", "all")} />
                <Check type="radio" name="scope" label="Selected agents only" checked={form.agent_scope === "selected"}
                  onChange={() => set("agent_scope", "selected")} />
                {form.agent_scope === "selected" && (
                  <div className="max-h-44 space-y-2 overflow-auto pl-6">
                    {agents.map((a) => (
                      <Check key={a.id} label={a.name} checked={selected.includes(a.id)}
                        onChange={() => set("agent_ids", toggle(selected, a.id))} />
                    ))}
                  </div>
                )}
              </Section>

              <Section title="Call types">
                <Check label="Web calls" checked={form.channels.includes("web")}
                  onChange={() => set("channels", toggle(form.channels, "web"))} />
                <Check label={phoneReady ? "Telephone calls" : "Telephone calls (not ready yet)"}
                  disabled={!phoneReady && !form.channels.includes("phone")} checked={form.channels.includes("phone")}
                  onChange={() => set("channels", toggle(form.channels, "phone"))} />
              </Section>

              <div className="flex justify-between gap-2">
                {configured ? (
                  <button type="button" className={button + " text-red-600"} disabled={busy}
                    onClick={() => window.confirm("Disconnect WhatsApp?") && run(whatsappApi.disconnect, "Disconnected.")}>
                    Disconnect
                  </button>
                ) : <span />}
                <button className={primary + " flex items-center gap-2"} disabled={busy}>
                  {busy && <Loader2 size={14} className="animate-spin" />} Save changes
                </button>
              </div>
            </form>
          )}

          {configured && <WhatsAppTools info={info} />}
        </div>
      )}
    </section>
  );
}
