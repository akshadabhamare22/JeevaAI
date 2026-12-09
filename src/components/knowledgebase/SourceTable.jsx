import { FileText, Globe, File, Trash2, MoreHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import StatusBadge from "../common/StatusBadge";
import { formatDate, formatShortId, formatFileSize } from "../../services/knowledgeBaseService";

const TYPE_META = {
  TEXT: { icon: FileText, className: "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
  URL: { icon: Globe, className: "text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20" },
  FILE: { icon: File, className: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20" },
};

function TypeBadge({ type }) {
  const meta = TYPE_META[type] || TYPE_META.TEXT;
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wide ${meta.className}`}
    >
      <Icon size={11} />
      {type}
    </span>
  );
}

function RowActionsMenu({ onDelete }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative flex justify-end">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        aria-label="Row actions"
        className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-black/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100"
      >
        <MoreHorizontal size={16} />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full z-20 mt-1 w-40 overflow-hidden rounded-lg border border-black/[0.08] bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#15161a]"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-[13px] font-medium text-red-500 transition hover:bg-red-500/[0.08] dark:text-red-400"
          >
            <Trash2 size={13} />
            Delete Source
          </button>
        </div>
      )}
    </div>
  );
}

export default function SourceTable({
  sources,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onDeleteSource,
}) {
  const allSelected = sources.length > 0 && selectedIds.length === sources.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-200 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:border-white/10">
            <th className="w-10 px-4 py-3">
              <input
                type="checkbox"
                checked={allSelected}
                ref={(el) => {
                  if (el) el.indeterminate = someSelected;
                }}
                onChange={onToggleSelectAll}
                aria-label="Select all sources"
                className="h-4 w-4 rounded border-zinc-300 text-cyan-500 focus:ring-cyan-400 dark:border-white/20 dark:bg-transparent"
              />
            </th>
            <th className="px-2 py-3">Source</th>
            <th className="px-2 py-3">Type</th>
            <th className="px-2 py-3">Status</th>
            <th className="px-2 py-3">Added</th>
            <th className="w-16 px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sources.map((source) => {
            const isSelected = selectedIds.includes(source.id);
            return (
              <tr
                key={source.id}
                className={`border-b border-zinc-100 transition-colors last:border-0 dark:border-white/[0.05] ${
                  isSelected ? "bg-cyan-50/50 dark:bg-cyan-400/[0.04]" : "hover:bg-zinc-50 dark:hover:bg-white/[0.02]"
                }`}
              >
                <td className="px-4 py-3.5">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleSelect(source.id)}
                    aria-label={`Select ${source.title}`}
                    className="h-4 w-4 rounded border-zinc-300 text-cyan-500 focus:ring-cyan-400 dark:border-white/20 dark:bg-transparent"
                  />
                </td>
                <td className="px-2 py-3.5">
                  <p className="max-w-[260px] truncate font-medium text-zinc-900 dark:text-zinc-100">
                    {source.title}
                  </p>
                  <p className="mt-0.5 max-w-[260px] truncate font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                    {formatShortId(source.id)}
                    {source.type === "URL" && source.url ? ` • ${source.url}` : ""}
                    {source.type === "FILE" && source.fileName
                      ? ` • ${source.fileName}${source.fileSize ? ` (${formatFileSize(source.fileSize)})` : ""}`
                      : ""}
                  </p>
                </td>
                <td className="px-2 py-3.5">
                  <TypeBadge type={source.type} />
                </td>
                <td className="px-2 py-3.5">
                  <StatusBadge status={source.status} />
                </td>
                <td className="whitespace-nowrap px-2 py-3.5 text-zinc-600 dark:text-zinc-400">
                  {formatDate(source.addedAt)}
                </td>
                <td className="px-4 py-3.5">
                  <RowActionsMenu onDelete={() => onDeleteSource(source.id)} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
