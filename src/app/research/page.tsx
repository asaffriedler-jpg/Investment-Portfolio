import Link from "next/link";
import { CoverageTable } from "@/components/CoverageTable";
import { MethodologyDisclosure } from "@/components/MethodologyDisclosure";
import { getAllResources, getAllTheses } from "@/lib/content";
import { formatCurrency, formatPercent } from "@/lib/format";
import { enrichThesis, getMarketData } from "@/lib/market";

export default function ResearchIndexPage() {
  const theses = getAllTheses();
  const resources = getAllResources();
  const market = getMarketData();
  const enriched = theses.map((t) => enrichThesis(t, market));

  const flagship = enriched.filter(
    (item) => item.thesis.frontmatter.coverageType === "flagship"
  );
  const automated = enriched.filter(
    (item) => item.thesis.frontmatter.coverageType === "automated"
  );

  return (
    <div className="space-y-10">
      <header className="border-b border-zinc-300 dark:border-zinc-800 pb-6">
        <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
          Investment Research &amp; Coverage Archive
        </div>
        <h1 className="font-serif text-3xl font-bold text-ink dark:text-white">
          Active Positions, Research Memos &amp; Quantitative Models
        </h1>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300 max-w-3xl">
          This archive distinguishes active portfolio pitches (tracked against live
          market quotes with transparent methodology) from standalone quantitative
          modeling projects.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Active Coverage Ledger (Equal-Weighted Underlying Equity Basis)
        </h2>
        <CoverageTable items={enriched} />
      </section>

      <MethodologyDisclosure items={enriched} marketUpdatedAt={market.updatedAt} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
            <h2 className="font-serif text-xl font-bold text-ink dark:text-white">
              Active Flagship Pitches
            </h2>
            <span className="text-[11px] font-mono uppercase text-amber-800 dark:text-amber-300">
              Primary Underwriting
            </span>
          </div>

          <div className="space-y-3">
            {flagship.map((item) => {
              const fm = item.thesis.frontmatter;
              const pnlPos = (item.sinceEntryPct ?? 0) >= 0;
              return (
                <Link
                  key={item.thesis.slug}
                  href={`/research/${item.thesis.slug}`}
                  className="block rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif text-lg font-bold text-ink dark:text-white">
                      {fm.ticker} · {fm.company}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        pnlPos
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-700 dark:text-rose-400"
                      }`}
                    >
                      P/L: {formatPercent(item.sinceEntryPct)}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed">
                    {fm.summary}
                  </p>
                  <div className="mt-3 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 flex flex-wrap justify-between gap-2">
                    <span>
                      {fm.rating} · Pitched {fm.entryDate} @ {formatCurrency(fm.entryPrice)}
                    </span>
                    <span>
                      Now {formatCurrency(item.currentPrice)} · Base PT{" "}
                      {formatCurrency(fm.baseTarget)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
              <h2 className="font-serif text-xl font-bold text-ink dark:text-white">
                Quantitative Modeling Projects
              </h2>
              <span className="text-[11px] font-mono uppercase text-sky-800 dark:text-sky-300">
                Non-Position Showcase
              </span>
            </div>

            {resources.map((res) => (
              <Link
                key={res.slug}
                href={`/resources/${res.slug}`}
                className="block rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif text-lg font-bold text-ink dark:text-white">
                    {res.title}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {res.date}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed">
                  {res.summary}
                </p>
              </Link>
            ))}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
              <h2 className="font-serif text-xl font-bold text-ink dark:text-white">
                AI-Monitored Coverage
              </h2>
              <span className="text-[11px] font-mono uppercase text-zinc-500 dark:text-zinc-400">
                Gated Pipeline
              </span>
            </div>

            {automated.length === 0 ? (
              <div className="rounded border border-dashed border-zinc-300 dark:border-zinc-700 p-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                All four active pitches are human-authored Flagship positions. Additional
                names with <code>coverageType: &quot;automated&quot;</code> can be added
                under <code>content/theses/</code> for gated post-market SEC monitoring.
              </div>
            ) : (
              <div className="space-y-3">
                {automated.map((item) => {
                  const fm = item.thesis.frontmatter;
                  return (
                    <Link
                      key={item.thesis.slug}
                      href={`/research/${item.thesis.slug}`}
                      className="block rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors"
                    >
                      <div className="flex items-baseline justify-between">
                        <span className="font-serif text-lg font-bold text-ink dark:text-white">
                          {fm.ticker} · {fm.company}
                        </span>
                        <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          {formatPercent(item.impliedUpside)} to PT
                        </span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed">
                        {fm.summary}
                      </p>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
