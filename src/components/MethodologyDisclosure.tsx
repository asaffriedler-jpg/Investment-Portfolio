import { Info } from "lucide-react";
import type { EnrichedThesis } from "@/lib/market";
import { formatCurrency, formatPercent } from "@/lib/format";

export function MethodologyDisclosure({
  items,
  marketUpdatedAt,
}: {
  items: EnrichedThesis[];
  marketUpdatedAt: string;
}) {
  const formattedStamp = marketUpdatedAt
    ? new Date(marketUpdatedAt).toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZoneName: "short",
      })
    : "Unavailable";

  return (
    <section className="rounded border border-zinc-300 dark:border-zinc-800 bg-zinc-50/70 dark:bg-slatepanel p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
          <h3 className="text-[11px] font-mono uppercase tracking-widest text-zinc-700 dark:text-zinc-300 font-semibold">
            Performance Methodology, Data Basis &amp; Verification Notes
          </h3>
        </div>
        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
          Live Quote Snapshot: {formattedStamp} (yfinance)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
        <ul className="space-y-1.5 list-disc pl-4">
          <li>
            <strong>Equal-Weighted Portfolio:</strong> Headline averages assign equal
            weight ({(100 / Math.max(1, items.length)).toFixed(1)}% each) across the{" "}
            {items.length} active positions rather than capital-weighted sizing.
          </li>
          <li>
            <strong>Reference Prices vs. Execution:</strong> Performance is measured
            from stated pitch reference prices (`entryPrice`), not executed brokerage
            fills, and represents <strong>100% unrealized</strong> mark-to-market P/L.
          </li>
          <li>
            <strong>Gross of Costs:</strong> Returns are gross of commissions,
            slippage, option bid-ask spreads, and short-borrow financing fees.
          </li>
          <li>
            <strong>Short Position Math:</strong> Calculated symmetrically on the
            underlying equity as <code>(Pitch Price − Current Price) / Pitch Price</code>.
          </li>
        </ul>

        <ul className="space-y-1.5 list-disc pl-4">
          <li>
            <strong>Options &amp; Credit Exclusions:</strong> Headline P/L and Return to
            Base PT reflect <em>underlying common equity</em> only—excluding `POWL` collar
            caps/floors, `ORCL` put-butterfly entry debits/nonlinear payoffs, and
            institutional CDS carry/MTM.
          </li>
          <li>
            <strong>Audit-Log Point-in-Time Reconciliation:</strong> Historical audit
            entries record the market price on that specific review date (e.g., `LRCX`
            Dec 9 snapshot was `$188.97` / `-5.5%`, whereas current live `yfinance` quote
            is `{formatCurrency(items.find((i) => i.thesis.frontmatter.ticker === "LRCX")?.currentPrice)}` /{" "}
            {formatPercent(items.find((i) => i.thesis.frontmatter.ticker === "LRCX")?.sinceEntryPct)}).
          </li>
          <li>
            <strong>Items Flagged for Manual Verification:</strong> (1) `LRCX` original
            Oct 30 memo cited `$239.11` before revision to `$200.00` basis; (2) `ONDS`
            calendar pitch date is listed as `2026 (Post-Q2)` pending exact date; (3)
            `ORCL` butterfly debit (`$2.00/sh`) is illustrative pending live option quotes.
          </li>
        </ul>
      </div>

      <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 overflow-x-auto">
        <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
          Exact Per-Position Mark-to-Market Basis ({formattedStamp})
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-[11px] font-mono tabular-nums">
          {items.map((item) => {
            const fm = item.thesis.frontmatter;
            return (
              <div
                key={fm.ticker}
                className="rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-terminal/60 px-3 py-2"
              >
                <div className="flex items-center justify-between font-semibold text-ink dark:text-white">
                  <span>
                    {fm.ticker} ({item.isShort ? "Short" : "Long"})
                  </span>
                  <span>{formatPercent(item.sinceEntryPct)}</span>
                </div>
                <div className="text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Ref {formatCurrency(fm.entryPrice)} ({fm.entryDate}) →{" "}
                  {formatCurrency(item.currentPrice)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
