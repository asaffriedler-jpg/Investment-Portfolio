import Link from "next/link";
import { AlertTriangle, ArrowLeft, ShieldAlert } from "lucide-react";
import { AuditLog } from "@/components/AuditLog";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { MetricsStrip } from "@/components/MetricsStrip";
import { PayoffChart } from "@/components/PayoffChart";
import { TargetMatrix } from "@/components/TargetMatrix";
import type { EnrichedThesis } from "@/lib/market";

export function StockMemoView({
  enriched,
  isDraft = false,
}: {
  enriched: EnrichedThesis;
  isDraft?: boolean;
}) {
  const { thesis } = enriched;
  const fm = thesis.frontmatter;
  const isFlagship = fm.coverageType === "flagship";

  const quickNav = [
    { href: "#snapshot", label: "Market Snapshot" },
    { href: "#scenarios", label: "Bull / Base / Bear" },
    ...(fm.optionPayoff ? [{ href: "#payoff", label: "Payoff Graph" }] : []),
    { href: "#memo", label: "Full Research Memo" },
    { href: "#risks", label: "Risks & Kill-Switches" },
    { href: "#audit", label: "Audit History" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/research"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 hover:text-ink dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Research Universe
        </Link>

        <span
          className={`px-2.5 py-1 rounded text-[11px] font-mono uppercase tracking-wider border ${
            isDraft
              ? "bg-amber-100 text-amber-900 border-amber-400 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-700"
              : "bg-emerald-50 text-emerald-900 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800"
          }`}
        >
          {isDraft
            ? "Staged Draft Preview — Not Published"
            : "Active Position — Open Coverage"}
        </span>
      </div>

      {/* Institutional Memo Header */}
      <header className="border-b border-zinc-300 dark:border-zinc-800 pb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className={`px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider border ${
              isFlagship
                ? "bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-800"
                : "bg-sky-50 text-sky-900 border-sky-200 dark:bg-sky-950/50 dark:text-sky-200 dark:border-sky-800"
            }`}
          >
            {isFlagship ? "Flagship Human-Written Pitch" : "AI-Monitored Coverage"}
          </span>
          <span className="px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700">
            {fm.rating} · {fm.conviction} Conviction
          </span>
          {fm.instrument && (
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
              {fm.instrument}
            </span>
          )}
          {fm.horizon && (
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
              Horizon: {fm.horizon}
            </span>
          )}
          <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
            {fm.supplyChainTier ? `${fm.supplyChainTier} · ` : ""}
            {fm.sector} · Last Audit: {fm.lastAuditDate}
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink dark:text-white">
          {fm.ticker}: {fm.company}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300 max-w-4xl">
          {fm.summary}
        </p>

        {/* Quick Section Navigation */}
        <nav
          aria-label="Memo sections"
          className="mt-5 pt-3 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center gap-4 overflow-x-auto text-[11px] font-mono uppercase tracking-wider"
        >
          {quickNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-zinc-600 dark:text-zinc-400 hover:text-ink dark:hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Live Price & Valuation Metrics */}
      <div id="snapshot" className="scroll-mt-28">
        <MetricsStrip item={enriched} />
      </div>

      {/* Bull / Base / Bear Matrix */}
      <div id="scenarios" className="scroll-mt-28">
        <TargetMatrix item={enriched} />
      </div>

      {/* Option Strategy vs. Share Price Payoff Comparison */}
      {fm.optionPayoff && (
        <div id="payoff" className="scroll-mt-28">
          <PayoffChart config={fm.optionPayoff} currentPrice={enriched.currentPrice} />
        </div>
      )}

      {/* Core Thesis Body */}
      <article
        id="memo"
        className="scroll-mt-28 rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-5 sm:p-8"
      >
        <MarkdownRenderer content={thesis.content} />
      </article>

      {/* Key Risks & Kill-Switches */}
      {(fm.keyRisks.length > 0 || fm.killSwitches.length > 0) && (
        <section
          id="risks"
          className="scroll-mt-28 grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          <div className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-5">
            <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5 mb-3">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                Key Fundamental Risks
              </h2>
            </div>
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
              {fm.keyRisks.map((risk, idx) => (
                <li key={idx}>{risk}</li>
              ))}
            </ul>
          </div>

          <div className="rounded border border-rose-300 dark:border-rose-900 bg-rose-50/30 dark:bg-rose-950/15 p-5">
            <div className="flex items-center gap-2 border-b border-rose-200 dark:border-rose-900/70 pb-2.5 mb-3">
              <ShieldAlert className="h-4 w-4 text-rose-700 dark:text-rose-400" />
              <h2 className="text-[11px] font-mono uppercase tracking-widest text-rose-800 dark:text-rose-300">
                Thesis-Invalidation Triggers (Kill-Switches)
              </h2>
            </div>
            <ul className="space-y-2 text-sm text-zinc-800 dark:text-zinc-200 list-disc pl-4">
              {fm.killSwitches.map((ks, idx) => (
                <li key={idx}>{ks}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Chronological Thesis Audit Log */}
      <div id="audit" className="scroll-mt-28">
        <AuditLog entries={fm.auditLog} />
      </div>
    </div>
  );
}
