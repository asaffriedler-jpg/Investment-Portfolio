import type { AuditLogEntry } from "@/lib/content";

export function AuditLog({ entries }: { entries: AuditLogEntry[] }) {
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2.5 mb-4">
        <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Chronological Thesis Audit Log (CIO Gating Ledger)
        </h2>
        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
          {sorted.length} {sorted.length === 1 ? "Entry" : "Entries"}
        </span>
      </div>

      {sorted.length === 0 ? (
        <p className="text-xs font-mono text-zinc-500">No audit entries recorded yet.</p>
      ) : (
        <ol className="space-y-4">
          {sorted.map((entry, idx) => (
            <li
              key={`${entry.date}-${idx}`}
              className="relative pl-5 border-l border-zinc-300 dark:border-zinc-700"
            >
              <span className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full bg-zinc-900 dark:bg-zinc-200" />
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-semibold text-ink dark:text-white">
                  {entry.date}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700">
                  {entry.decision}
                </span>
                <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                  by {entry.author}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 mt-1">
                {entry.note}
              </p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
