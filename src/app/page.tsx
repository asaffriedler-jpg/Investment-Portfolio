import Link from "next/link";
import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import { CoverageTable } from "@/components/CoverageTable";
import { getAllResources, getAllTheses, getPageDocument } from "@/lib/content";
import { formatCurrency, formatPercent } from "@/lib/format";
import { enrichThesis, getMarketData } from "@/lib/market";

export default function HomePage() {
  const theses = getAllTheses();
  const resources = getAllResources();
  const market = getMarketData();
  const bio = getPageDocument("bio.md");
  const links = (bio.meta.links ?? {}) as Record<string, string>;
  const enriched = theses.map((t) => enrichThesis(t, market));

  const flagship = enriched.filter(
    (item) => item.thesis.frontmatter.coverageType === "flagship"
  );
  const automatedCount = enriched.length - flagship.length;

  const validPnl = enriched
    .map((item) => item.sinceEntryPct)
    .filter((v): v is number => v !== null);
  const avgPnl =
    validPnl.length > 0
      ? validPnl.reduce((acc, v) => acc + v, 0) / validPnl.length
      : null;

  const validUpsides = enriched
    .map((item) => item.impliedUpside)
    .filter((v): v is number => v !== null);
  const avgUpside =
    validUpsides.length > 0
      ? validUpsides.reduce((acc, v) => acc + v, 0) / validUpsides.length
      : null;

  return (
    <div className="space-y-10">
      {/* Executive Positioning Banner */}
      <section className="border-b border-zinc-300 dark:border-zinc-800 pb-8 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-3xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-3">
            Asaf Friedler · Personal Investment Portfolio
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink dark:text-white leading-tight">
            Physical bottlenecks, capital cycle discipline, and asymmetric capital structure
            execution.
          </h1>
          <p className="mt-4 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
            This publication documents my independent equity and capital-structure research
            across the{" "}
            <strong className="font-semibold text-ink dark:text-white">
              Materials → Energy → TMT
            </strong>{" "}
            supply chain. Deep-dive{" "}
            <strong className="font-semibold text-ink dark:text-white">
              Flagship Pitches
            </strong>{" "}
            capture primary underwriting with live P/L tracking since pitch date, alongside an
            audited post-market surveillance framework governed by my written investment
            philosophy.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-mono">
            <Link
              href="/philosophy"
              className="inline-flex items-center gap-1.5 rounded bg-ink text-white dark:bg-zinc-100 dark:text-zinc-900 px-3.5 py-2 font-medium hover:opacity-90 transition-opacity"
            >
              Read Investment Philosophy
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Bio &amp; Credentials
            </Link>
            {links.resume && (
              <a
                href={links.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <FileText className="h-3.5 w-3.5" /> Resume (PDF)
              </a>
            )}
            {links.linkedin && (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                LinkedIn <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="shrink-0">
          <img
            src="/images/asaf-friedler.png"
            alt="Asaf Friedler"
            className="h-32 w-32 sm:h-40 sm:w-40 rounded-lg object-cover object-top border border-zinc-300 dark:border-zinc-700 shadow-sm bg-white"
          />
        </div>
      </section>

      {/* Portfolio / Coverage Summary Metrics */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
        <div className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4">
          <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Active Pitches
          </div>
          <div className="text-2xl font-mono font-bold text-ink dark:text-white mt-1">
            {enriched.length}
          </div>
          <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
            {flagship.length} Flagship · {automatedCount} AI-Monitored
          </div>
        </div>

        <div className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4">
          <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Mean P/L Since Pitch
          </div>
          <div
            className={`text-2xl font-mono font-bold mt-1 ${
              (avgPnl ?? 0) >= 0
                ? "text-emerald-700 dark:text-emerald-400"
                : "text-rose-700 dark:text-rose-400"
            }`}
          >
            {formatPercent(avgPnl)}
          </div>
          <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
            Direction-Adjusted Return
          </div>
        </div>

        <div className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4">
          <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Mean Return to PT
          </div>
          <div className="text-2xl font-mono font-bold text-emerald-700 dark:text-emerald-400 mt-1">
            {formatPercent(avgUpside)}
          </div>
          <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
            Remaining to Base Targets
          </div>
        </div>

        <div className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4">
          <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Book Composition
          </div>
          <div className="text-2xl font-mono font-bold text-ink dark:text-white mt-1">
            {enriched.filter((i) => !i.isShort).length}L /{" "}
            {enriched.filter((i) => i.isShort).length}S
          </div>
          <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
            Long / Short &amp; Collared
          </div>
        </div>
      </section>

      {/* Live Coverage Summary Table */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-2xl font-bold text-ink dark:text-white">
            Tracked Coverage Ledger
          </h2>
          <Link
            href="/research"
            className="text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:underline"
          >
            Full Research Index →
          </Link>
        </div>
        <CoverageTable items={enriched} />
      </section>

      {/* Featured Flagship Research */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-ink dark:text-white">
          Flagship Investment Memos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {flagship.map((item) => {
            const fm = item.thesis.frontmatter;
            const pnlPos = (item.sinceEntryPct ?? 0) >= 0;
            return (
              <Link
                key={item.thesis.slug}
                href={`/research/${item.thesis.slug}`}
                className="group rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-5 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span
                      className={`px-2 py-0.5 rounded border uppercase tracking-wider text-[10px] ${
                        item.isShort
                          ? "bg-rose-50 text-rose-900 border-rose-300 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-800"
                          : "bg-emerald-50 text-emerald-900 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800"
                      }`}
                    >
                      {fm.rating}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">
                      Pitched: {fm.entryDate}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-ink dark:text-white mt-3 group-hover:underline">
                    {fm.ticker} — {fm.company}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed">
                    {fm.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-3 gap-2 text-xs font-mono tabular-nums">
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">
                      Pitch / Now
                    </span>
                    <span className="font-semibold text-ink dark:text-white">
                      {formatCurrency(fm.entryPrice)} / {formatCurrency(item.currentPrice)}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">
                      P/L Since Pitch
                    </span>
                    <span
                      className={`font-semibold ${
                        pnlPos
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-700 dark:text-rose-400"
                      }`}
                    >
                      {formatPercent(item.sinceEntryPct)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-zinc-500 block text-[10px] uppercase">
                      Base PT
                    </span>
                    <span className="font-semibold text-ink dark:text-white">
                      {formatCurrency(fm.baseTarget)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {resources.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-2xl font-bold text-ink dark:text-white">
              Additional Resources &amp; Modeling Case Studies
            </h2>
            <Link
              href="/resources"
              className="text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:underline"
            >
              View All Resources →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {resources.map((res) => (
              <Link
                key={res.slug}
                href={`/resources/${res.slug}`}
                className="group rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-5 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 uppercase tracking-wider text-[10px]">
                    {res.category}
                  </span>
                  <span className="text-zinc-500 dark:text-zinc-400">
                    Case Study · {res.date}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-ink dark:text-white mt-2.5 group-hover:underline">
                  {res.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed max-w-4xl">
                  {res.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
