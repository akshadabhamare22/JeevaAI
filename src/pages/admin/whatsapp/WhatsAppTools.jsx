import React, { useEffect, useState } from "react";
import whatsappApi from "./whatsappApi";
import { getIntegrationApiError } from "../integrations/integrationsApi";

const input = "h-10 rounded-lg border border-black/10 bg-white px-3 text-[13px] dark:border-white/10 dark:bg-[#09090B]";
const button = "rounded-lg border border-black/10 px-4 py-2 text-[13px] font-medium disabled:opacity-50 dark:border-white/10";
const block = "space-y-2 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]";

export default function WhatsAppTools({ info }) {
  const [recipient, setRecipient] = useState("");
  const [history, setHistory] = useState([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({ text: "", failed: false });
  const fail = (e) => setNotice({ text: getIntegrationApiError(e), failed: true });

  const loadHistory = () =>
    whatsappApi.history().then(({ data }) => setHistory(data.items || [])).catch(fail);

  useEffect(() => {
    loadHistory();
  }, []);

  async function sendTest() {
    setBusy(true);
    setNotice({ text: "", failed: false });
    try {
      const { data } = await whatsappApi.test(recipient);
      setNotice({
        text: data.already_queued ? "A test was already queued recently." : "Test queued. The send worker will process it.",
        failed: false,
      });
      await loadHistory();
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  }

  const ready = info.enabled && info.send_enabled;

  return (
    <div className="space-y-4">
      {notice.text && (
        <p role="status" className={"text-[12px] " + (notice.failed ? "text-red-600" : "text-emerald-600")}>{notice.text}</p>
      )}
      <div className={block}>
        <h3 className="text-[13px] font-semibold">Test notification</h3>
        <p className="text-[12px] text-zinc-500">
          {ready ? "Pick a saved recipient." : "Turn on notifications and real sending, then save, to use this."}
        </p>
        <div className="flex flex-wrap gap-2">
          <select className={input} value={recipient} onChange={(e) => setRecipient(e.target.value)} aria-label="Test recipient">
            <option value="">Select number</option>
            {(info.recipients || []).map((n) => <option key={n} value={n}>+{n}</option>)}
          </select>
          <button type="button" className={button} onClick={sendTest}
            disabled={busy || !ready || !(info.recipients || []).includes(recipient)}>
            Send test
          </button>
        </div>
      </div>
      <div className={block}>
        <div className="flex items-center justify-between">
          <h3 className="text-[13px] font-semibold">Delivery history</h3>
          <button type="button" className={button} onClick={loadHistory}>Refresh</button>
        </div>
        {history.length === 0 ? (
          <p className="text-[12px] text-zinc-500">No messages yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr>{["Time", "Call", "Sent to", "Status", "Error"].map((h) => <th key={h} className="py-1 pr-3">{h}</th>)}</tr>
              </thead>
              <tbody>
                {history.map((m) => (
                  <tr key={m.request_id}>
                    <td className="py-1 pr-3">{new Date(m.created_at || m.updated_at).toLocaleString()}</td>
                    <td className="pr-3">{m.call_id || "Test"}</td>
                    <td className="pr-3">{m.recipient_masked}</td>
                    <td className="pr-3">{m.status}</td>
                    <td>{m.error || "None"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
