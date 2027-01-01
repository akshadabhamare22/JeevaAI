import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Eye,
  FilterX,
  Headphones,
  Mail,
  Phone,
  Search,
  ShieldCheck,
  X,
  XCircle,
} from "lucide-react";

import config from "../../../config/Config";

const PAGE_SIZE = 5;

const STATUS_META = {
  submitted: {
    label: "Submitted",
    className:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300",
    description: "Contact details saved; demo startup outcome is not recorded yet.",
  },
  started: {
    label: "Started",
    className:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300",
    description: "A demo session was issued. This does not confirm that a conversation was completed.",
  },
  failed: {
    label: "Failed",
    className:
      "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300",
    description: "The demo worker did not start the session.",
  },
};

const formatDateTime = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const formatLanguage = (value) => {
  const labels = {
    english: "English",
    hindi: "Hindi",
    hinglish: "Hinglish",
    marathi: "Marathi",
  };
  return labels[String(value || "").toLowerCase()] || value || "—";
};

function StatusBadge({ status }) {
  const meta = STATUS_META[status] || {
    label: status || "Unknown",
    className:
      "border-slate-200 bg-slate-50 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${meta.className}`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {meta.label}
    </span>
  );
}

function StatCard({ title, value, hint, icon: Icon, tone }) {
  const tones = {
    cyan: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
    green: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
    rose: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-white/[0.08] dark:bg-[#0C0D10]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
            {value}
          </p>
          <p className="mt-1.5 text-xs text-slate-400 dark:text-zinc-500">
            {hint}
          </p>
        </div>
        <div className={`rounded-xl p-3 ${tones[tone] || tones.cyan}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value, icon: Icon }) {
  return (
    <div className="flex gap-3 border-b border-slate-100 py-3 last:border-b-0 dark:border-white/[0.06]">
      {Icon ? (
        <div className="mt-0.5 text-slate-400 dark:text-zinc-500">
          <Icon size={16} />
        </div>
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-zinc-500">
          {label}
        </p>
        <p className="mt-1 break-all text-sm font-medium text-slate-800 dark:text-zinc-200">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

function LeadDetailsModal({ lead, onClose }) {
  useEffect(() => {
    if (!lead) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lead, onClose]);

  if (!lead) return null;

  const statusMeta = STATUS_META[lead.status] || STATUS_META.submitted;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <section
        aria-labelledby="demo-lead-modal-title"
        aria-modal="true"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#111315]"
        role="dialog"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-5 dark:border-white/[0.07] sm:p-6">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-600 dark:text-cyan-400">
              <Headphones size={14} /> Demo lead
            </div>
            <h2
              className="text-xl font-bold text-slate-900 dark:text-zinc-100"
              id="demo-lead-modal-title"
            >
              Lead details
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
              Preview record · {lead.id}
            </p>
          </div>
          <button
            aria-label="Close details"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
            onClick={onClose}
            type="button"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/[0.07] dark:bg-white/[0.03]">
            <div>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Selected voice
              </p>
              <p className="mt-1 text-lg font-bold text-slate-900 dark:text-zinc-100">
                {lead.voice_name}
              </p>
            </div>
            <StatusBadge status={lead.status} />
          </div>

          <div className="divide-y-0">
            <DetailRow label="Email ID" value={lead.email} icon={Mail} />
            <DetailRow label="Mobile number" value={lead.phone_number} icon={Phone} />
            <DetailRow label="Voice ID" value={lead.voice_id} />
            <DetailRow label="Language" value={formatLanguage(lead.language)} />
            <DetailRow
              label="Submitted at (local time)"
              value={formatDateTime(lead.created_at)}
              icon={CalendarDays}
            />
            <DetailRow label="Session ID" value={lead.session_id || "Not issued"} />
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 p-4 dark:border-white/[0.07]">
            <p className="text-sm font-semibold text-slate-800 dark:text-zinc-200">
              Status meaning
            </p>
            <p className="mt-1.5 text-sm leading-6 text-slate-500 dark:text-zinc-400">
              {statusMeta.description}
            </p>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 p-4 dark:border-white/[0.07]">
          <button
            className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-zinc-200"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>
      </section>
    </div>
  );
}

export default function LiveDemos() {
  const [search, setSearch] = useState("");
  const [voiceFilter, setVoiceFilter] = useState("all");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedLead, setSelectedLead] = useState(null);
  const [leads, setLeads] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadLeads = async () => {
      setLoading(true);
      setError("");

      try {
        let auth = {};
        try {
          auth = JSON.parse(localStorage.getItem("JeevaAI_auth") || "{}");
        } catch {
          auth = {};
        }

        const token = auth.token || localStorage.getItem("access_token");
        if (!token) {
          throw new Error("Your Superadmin session was not found. Please log in again.");
        }

        const baseUrl = String(config.BASE_URL || "").replace(/\/$/, "");
        if (!baseUrl) {
          throw new Error("API base URL is missing. Please check config/Config.");
        }

        const params = new URLSearchParams({
          limit: String(PAGE_SIZE),
          offset: String((page - 1) * PAGE_SIZE),
        });

        const response = await fetch(`${baseUrl}/admin/demo-leads?${params.toString()}`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `${auth.token_type || "bearer"} ${token}`,
          },
          signal: controller.signal,
        });

        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          const message =
            payload.detail || payload.message ||
            (response.status === 401 || response.status === 403
              ? "You do not have permission to view Demo Leads. Please sign in as Superadmin."
              : `Unable to load demo leads (HTTP ${response.status}).`);
          throw new Error(message);
        }

        const items = Array.isArray(payload.items) ? payload.items : [];
        const normalizedItems = items.map((item, index) => {
          const voiceId = item.voice_id || "";
          return {
            ...item,
            id: item.id ?? item.lead_id ?? item.session_id ?? `${(page - 1) * PAGE_SIZE + index}`,
            voice_name:
              item.voice_name ||
              (voiceId === "vinayak" ? "Sidharth" : voiceId === "anika" ? "Kaira" : voiceId || "—"),
            status: String(item.status || "submitted").toLowerCase(),
          };
        });

        setLeads(normalizedItems);
        setTotal(Number(payload.total) || 0);
      } catch (err) {
        if (err.name !== "AbortError") {
          setLeads([]);
          setTotal(0);
          setError(err.message || "Something went wrong while loading demo leads.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadLeads();
    return () => controller.abort();
  }, [page, reloadKey]);

  const stats = useMemo(() => {
    return {
      total,
      started: leads.filter((lead) => lead.status === "started").length,
      submitted: leads.filter((lead) => lead.status === "submitted").length,
      failed: leads.filter((lead) => lead.status === "failed").length,
    };
  }, [leads, total]);

  const filteredLeads = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return leads.filter((lead) => {
      const matchesSearch =
        !normalizedSearch ||
        [lead.email, lead.phone_number, lead.session_id, lead.id]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(normalizedSearch));

      const matchesVoice = voiceFilter === "all" || lead.voice_id === voiceFilter;
      const matchesLanguage = languageFilter === "all" || lead.language === languageFilter;
      const matchesStatus = statusFilter === "all" || lead.status === statusFilter;

      return matchesSearch && matchesVoice && matchesLanguage && matchesStatus;
    });
  }, [leads, search, voiceFilter, languageFilter, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageLeads = filteredLeads;

  const resetFilters = () => {
    setSearch("");
    setVoiceFilter("all");
    setLanguageFilter("all");
    setStatusFilter("all");
    setPage(1);
  };

  const updateFilter = (setter) => (event) => {
    setter(event.target.value);
    setPage(1);
  };

  return (
    <div className="min-h-full bg-slate-50 px-4 py-6 text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400">
              <ShieldCheck size={15} /> Platform management
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Demo Leads
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-zinc-400">
              Review visitor details and the status of public Sidharth and Kaira demo requests.
            </p>
          </div>

          <button
            className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-2 text-xs font-semibold text-cyan-800 transition hover:bg-cyan-100 disabled:opacity-50 dark:border-cyan-500/20 dark:bg-cyan-500/10 dark:text-cyan-300"
            onClick={() => setReloadKey((value) => value + 1)}
            disabled={loading}
            type="button"
          >
            <span className={`h-2 w-2 rounded-full bg-cyan-500 ${loading ? "animate-pulse" : ""}`} />
            {loading ? "Loading live leads…" : "Refresh"}
          </button>
        </div>

        {error ? (
          <div className="mb-6 flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-500/20 dark:bg-rose-500/[0.07] dark:text-rose-200 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 shrink-0" size={17} />
              <p className="leading-6">{error}</p>
            </div>
            <button
              className="rounded-lg border border-rose-300 px-3 py-2 text-xs font-semibold hover:bg-rose-100 dark:border-rose-500/30 dark:hover:bg-rose-500/10"
              onClick={() => setReloadKey((value) => value + 1)}
              type="button"
            >
              Try again
            </button>
          </div>
        ) : null}

        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total demo leads" value={stats.total} hint="Total records from backend" icon={Headphones} tone="cyan" />
          <StatCard title="Sessions started" value={stats.started} hint="On this page" icon={CheckCircle2} tone="green" />
          <StatCard title="Awaiting startup" value={stats.submitted} hint="On this page" icon={Clock3} tone="amber" />
          <StatCard title="Failed to start" value={stats.failed} hint="On this page" icon={XCircle} tone="rose" />
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#0C0D10]">
          <div className="border-b border-slate-100 p-5 dark:border-white/[0.07] sm:p-6">
            <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-zinc-100">Visitor submissions</h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                  {loading ? "Loading records…" : `${filteredLeads.length} matching records on this page`}
                </p>
              </div>
              <span className="text-xs text-slate-400 dark:text-zinc-500">Newest submissions first</span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[minmax(240px,1.5fr)_repeat(3,minmax(140px,1fr))_auto]">
              <label className="relative block">
                <span className="sr-only">Search email, mobile number or session ID</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-500" size={17} />
                <input
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 dark:border-white/10 dark:bg-[#111315] dark:text-zinc-100 dark:placeholder:text-zinc-600"
                  onChange={updateFilter(setSearch)}
                  placeholder="Search email, mobile, session…"
                  type="search"
                  value={search}
                />
              </label>

              <label>
                <span className="sr-only">Filter by voice</span>
                <select className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-cyan-500 dark:border-white/10 dark:bg-[#111315] dark:text-zinc-200" onChange={updateFilter(setVoiceFilter)} value={voiceFilter}>
                  <option value="all">All voices</option><option value="vinayak">Sidharth</option><option value="anika">Kaira</option>
                </select>
              </label>

              <label>
                <span className="sr-only">Filter by language</span>
                <select className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-cyan-500 dark:border-white/10 dark:bg-[#111315] dark:text-zinc-200" onChange={updateFilter(setLanguageFilter)} value={languageFilter}>
                  <option value="all">All languages</option><option value="english">English</option><option value="hindi">Hindi</option><option value="hinglish">Hinglish</option><option value="marathi">Marathi</option>
                </select>
              </label>

              <label>
                <span className="sr-only">Filter by status</span>
                <select className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-cyan-500 dark:border-white/10 dark:bg-[#111315] dark:text-zinc-200" onChange={updateFilter(setStatusFilter)} value={statusFilter}>
                  <option value="all">All statuses</option><option value="submitted">Submitted</option><option value="started">Started</option><option value="failed">Failed</option>
                </select>
              </label>

              <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.05]" onClick={resetFilters} type="button">
                <FilterX size={16} /> Reset
              </button>
            </div>
            <p className="mt-3 text-[11px] text-slate-400 dark:text-zinc-500">Search and filters apply to the records on the current server page.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500 dark:bg-white/[0.025] dark:text-zinc-500">
                  <th className="px-5 py-4">Email ID</th><th className="px-5 py-4">Mobile number</th><th className="px-5 py-4">Voice</th><th className="px-5 py-4">Language</th><th className="px-5 py-4">Submitted at</th><th className="px-5 py-4">Status</th><th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/[0.055]">
                {loading ? (
                  <tr><td className="px-5 py-16 text-center text-sm text-slate-500" colSpan={7}>Loading demo leads…</td></tr>
                ) : pageLeads.map((lead) => (
                  <tr className="transition hover:bg-slate-50/80 dark:hover:bg-white/[0.025]" key={lead.id}>
                    <td className="px-5 py-4"><div className="flex items-center gap-2.5"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300"><Mail size={15} /></span><span className="text-sm font-semibold text-slate-800 dark:text-zinc-200">{lead.email || "—"}</span></div></td>
                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-zinc-400">{lead.phone_number || "—"}</td>
                    <td className="px-5 py-4"><span className="text-sm font-semibold text-slate-800 dark:text-zinc-200">{lead.voice_name}</span><span className="mt-0.5 block text-[11px] text-slate-400 dark:text-zinc-500">{lead.voice_id || "—"}</span></td>
                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-zinc-400">{formatLanguage(lead.language)}</td>
                    <td className="px-5 py-4 text-sm text-slate-600 dark:text-zinc-400">{formatDateTime(lead.created_at)}</td>
                    <td className="px-5 py-4"><StatusBadge status={lead.status} /></td>
                    <td className="px-5 py-4 text-right"><button aria-label={`View lead ${lead.id}`} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-700 dark:border-white/10 dark:text-zinc-300 dark:hover:border-cyan-500/30 dark:hover:bg-cyan-500/10 dark:hover:text-cyan-300" onClick={() => setSelectedLead(lead)} type="button"><Eye size={14} /> View</button></td>
                  </tr>
                ))}

                {!loading && !error && pageLeads.length === 0 ? (
                  <tr><td className="px-5 py-16 text-center" colSpan={7}><div className="mx-auto flex max-w-sm flex-col items-center"><Search size={26} className="text-slate-300 dark:text-zinc-600" /><p className="mt-3 text-sm font-semibold text-slate-700 dark:text-zinc-300">No demo leads found</p><p className="mt-1 text-xs text-slate-500 dark:text-zinc-500">Try changing your search or filters.</p></div></td></tr>
                ) : null}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 dark:border-white/[0.07] sm:flex-row sm:items-center">
            <p className="text-xs text-slate-500 dark:text-zinc-500">
              {total === 0 ? "Showing 0 records" : `Showing ${(currentPage - 1) * PAGE_SIZE + 1}–${Math.min(currentPage * PAGE_SIZE, total)} of ${total} records`}
            </p>
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button aria-label="Previous page" className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.05]" disabled={currentPage <= 1 || loading} onClick={() => setPage((current) => Math.max(1, current - 1))} type="button"><ChevronLeft size={16} /></button>
              <span className="min-w-20 text-center text-xs font-semibold text-slate-600 dark:text-zinc-400">Page {currentPage} of {pageCount}</span>
              <button aria-label="Next page" className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.05]" disabled={currentPage >= pageCount || loading} onClick={() => setPage((current) => Math.min(pageCount, current + 1))} type="button"><ChevronRight size={16} /></button>
            </div>
          </div>
        </section>

        <div className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-400 dark:text-zinc-600"><ShieldCheck className="mt-0.5 shrink-0" size={14} /><p>Demo lead details are fetched from the protected Superadmin API. Contact details are not saved in browser storage by this page.</p></div>
      </div>

      <LeadDetailsModal lead={selectedLead} onClose={() => setSelectedLead(null)} />
    </div>
  );
}
