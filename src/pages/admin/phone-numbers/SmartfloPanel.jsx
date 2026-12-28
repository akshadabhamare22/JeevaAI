import React, { useEffect, useState } from "react";
import api, { errorText, isSuperadmin } from "./smartfloApi";

const box = "mb-4 space-y-4 rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#101012]";
const input = "h-9 min-w-0 flex-1 rounded-lg border border-black/10 bg-transparent px-3 text-xs dark:border-white/10";
const button = "rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white disabled:opacity-40";
const ACCOUNTS = "/telephony/accounts";
const CALLING = [["support_key", "Click-to-Call Support API key", "password"], ["account_sid", "Account SID", "text"],
  ["callback_secret", "Callback secret (32+ characters)", "password"], ["max_seconds", "Max seconds (1-3600)", "number"]];

export default function SmartfloPanel({ onChange }) {
  const admin = isSuperadmin();
  const [clientId, setClientId] = useState("");
  const [accounts, setAccounts] = useState([]);
  const [numbers, setNumbers] = useState({});
  const [form, setForm] = useState({});
  const [urls, setUrls] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const scope = () => (admin ? { params: { client_id: clientId } } : {});
  const owner = admin ? { client_id: clientId } : {};
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function load() {
    if (admin && !clientId) return;
    const { data } = await api.get(ACCOUNTS, scope());
    setAccounts(data);
  }

  async function run(action) {
    setBusy(true);
    setError("");
    try {
      await action();
      await load();
      onChange?.();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!admin) load().catch((e) => setError(errorText(e)));
  }, []);

  const connect = (e) => {
    e.preventDefault();
    run(async () => {
      await api.post(ACCOUNTS + "/connect", { provider: "smartflo", label: form.label || undefined, api_token: form.token, ...owner });
      setForm({});
    });
  };

  const saveCalling = (e, id) => {
    e.preventDefault();
    run(async () => {
      const { data } = await api.patch(`${ACCOUNTS}/${id}/calling`, {
        support_key: form.support_key, account_sid: form.account_sid,
        callback_secret: form.callback_secret, max_seconds: Number(form.max_seconds || 300),
      }, scope());
      setUrls(data.callback_urls || null);
      setForm({});
    });
  };

  const showNumbers = (id) => run(async () => {
    const { data } = await api.get(`${ACCOUNTS}/${id}/numbers`, scope());
    setNumbers((n) => ({ ...n, [id]: data }));
  });

  const importNumber = (id, n) => run(async () => {
    await api.post("/phone-numbers", {
      provider: "smartflo", telephony_account_id: id, provider_number_id: n.provider_number_id,
      number: n.number, label: n.label || undefined, ...owner,
    });
    const { data } = await api.get(`${ACCOUNTS}/${id}/numbers`, scope());
    setNumbers((all) => ({ ...all, [id]: data }));
  });

  return (
    <section className={box}>
      <h2 className="text-sm font-semibold">Tata Smartflo</h2>
      {admin && (
        <div className="flex gap-2">
          <input className={input} placeholder="Organization UUID" value={clientId}
            onChange={(e) => { setClientId(e.target.value.trim()); setAccounts([]); }} />
          <button type="button" className={button} disabled={!clientId || busy} onClick={() => run(async () => {})}>Load</button>
        </div>
      )}
      {error && <p role="alert" className="text-xs text-red-500">{error}</p>}

      <form className="flex flex-wrap gap-2" onSubmit={connect}>
        <input className={input} placeholder="Label (optional)" value={form.label || ""} onChange={set("label")} />
        <input className={input} type="password" required autoComplete="new-password" placeholder="Tata API token"
          value={form.token || ""} onChange={set("token")} />
        <button className={button} disabled={busy || (admin && !clientId)}>Connect</button>
      </form>

      {urls && <pre className="overflow-x-auto rounded-lg bg-black/5 p-3 text-[11px] dark:bg-white/5">{JSON.stringify(urls, null, 2)}</pre>}
      {!accounts.length && <p className="text-xs text-zinc-500">No account connected.</p>}

      {accounts.map((a) => (
        <div key={a.id} className="space-y-3 border-t border-black/10 pt-3 dark:border-white/10">
          <p className="text-xs">
            <b>{a.label || "Smartflo account"}</b> · {a.status} · {a.call_ready ? "Call ready (not carrier verified)" : a.calling_configured ? "Calling saved" : "Calling not configured"}
            <br />Carrier channels: {a.channel_limit ?? "awaiting verification"} · Jeeva limit: {a.organization_channel_limit ?? "-"} · Planned ceiling: {a.planned_channel_ceiling ?? "-"}
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={button} disabled={busy} onClick={() => showNumbers(a.id)}>Show numbers</button>
            <button type="button" className="text-xs text-red-500" disabled={busy}
              onClick={() => window.confirm("Delete this account?") && run(() => api.delete(`${ACCOUNTS}/${a.id}`, scope()))}>Delete account</button>
          </div>
          {(numbers[a.id] || []).map((n) => (
            <div key={n.provider_number_id} className="flex items-center justify-between text-xs">
              <span>{n.number} {n.label}</span>
              <button type="button" className={button} disabled={busy || n.imported} onClick={() => importNumber(a.id, n)}>
                {n.imported ? "Imported" : "Import"}
              </button>
            </div>
          ))}
          <details>
            <summary className="cursor-pointer text-xs font-semibold">Configure calling</summary>
            {a.callback_urls && <pre className="mt-2 overflow-x-auto text-[11px]">{JSON.stringify(a.callback_urls, null, 2)}</pre>}
            <form className="mt-2 grid gap-2 md:grid-cols-2" onSubmit={(e) => saveCalling(e, a.id)}>
              {CALLING.map(([key, label, type]) => (
                <input key={key} className={input} type={type} placeholder={label} autoComplete="new-password"
                  required={key !== "max_seconds"} minLength={key === "callback_secret" ? 32 : undefined}
                  value={form[key] || ""} onChange={set(key)} />
              ))}
              <button className={button} disabled={busy}>Save calling details</button>
            </form>
          </details>
          {admin && (
            <div className="flex gap-2">
              <input className={input} type="number" min="1" placeholder="Verified channel limit" value={form.channel_limit || ""} onChange={set("channel_limit")} />
              <button type="button" className={button} disabled={busy || !form.channel_limit}
                onClick={() => run(() => api.patch(`${ACCOUNTS}/${a.id}/capacity`, { channel_limit: Number(form.channel_limit) }, scope()))}>Set capacity</button>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
