import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllResources } from "@/lib/content";

export default function ResourcesIndexPage() {
  const resources = getAllResources();

  return (
    <div className="space-y-8">
      <header className="border-b border-zinc-300 dark:border-zinc-800 pb-6">
        <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
          Additional Resources &amp; Quantitative Modeling Work Samples
        </div>
        <h1 className="font-serif text-3xl font-bold text-ink dark:text-white">
          Financial Modeling &amp; Credit Case Studies
        </h1>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300 max-w-3xl">
          Analytical models, credit stress-tests, and Python simulation projects published as
          technical work samples. These studies are distinct from active Long/Short portfolio
          pitches.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5">
        {resources.map((res) => (
          <Link
            key={res.slug}
            href={`/resources/${res.slug}`}
            className="group rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-5 sm:p-6 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="px-2.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 uppercase tracking-wider text-[10px]">
                {res.category}
              </span>
              <span className="text-zinc-500 dark:text-zinc-400">
                Cutoff: {res.date} {res.horizon ? `· Horizon: ${res.horizon}` : ""}
              </span>
            </div>

            <div className="flex items-start justify-between gap-4 mt-3">
              <div>
                <h2 className="font-serif text-2xl font-bold text-ink dark:text-white group-hover:underline">
                  {res.title}
                </h2>
                {res.subtitle && (
                  <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-1">
                    {res.subtitle}
                  </p>
                )}
              </div>
              <ArrowUpRight className="h-5 w-5 text-zinc-400 group-hover:text-ink dark:group-hover:text-white shrink-0 mt-1" />
            </div>

            <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 mt-3 max-w-4xl">
              {res.summary}
            </p>

            {res.highlights.length > 0 && (
              <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
                {res.highlights.map((h) => (
                  <div key={h.label}>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {h.label}
                    </div>
                    <div className="text-sm font-mono font-semibold text-ink dark:text-white mt-0.5">
                      {h.value}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
