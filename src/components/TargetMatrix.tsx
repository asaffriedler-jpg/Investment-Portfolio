import type { EnrichedThesis } from "@/lib/market";
import { formatCurrency, formatPercent } from "@/lib/format";

export function TargetMatrix({ item }: { item: EnrichedThesis }) {
  const fm = item.thesis.frontmatter;
  const { isShort } = item;
  const payoff = fm.optionPayoff;

  const scenarios = isShort
    ? [
        {
          label: "Bull Case (Short Risk)",
          target: fm.bullTarget,
          delta: item.bullUpside,
          summary: fm.bullCaseSummary,
          accent: "border-rose-300 dark:border-rose-900 bg-rose-50/40 dark:bg-rose-950/20",
          deltaColor: "text-rose-700 dark:text-rose-400",
        },
        {
          label: "Base Case (Anchor)",
          target: fm.baseTarget,
          delta: item.impliedUpside,
          summary: fm.baseCaseSummary,
          accent: "border-zinc-900 dark:border-zinc-300 bg-zinc-50 dark:bg-zinc-900/60",
          deltaColor:
            (item.impliedUpside ?? 0) >= 0
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-rose-700 dark:text-rose-400",
        },
        {
          label: "Bear Case (Downside Target)",
          target: fm.bearTarget,
          delta: item.bearDownside,
          summary: fm.bearCaseSummary,
          accent: "border-emerald-300 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20",
          deltaColor: "text-emerald-700 dark:text-emerald-400",
        },
      ]
    : [
        {
          label: "Bear Case",
          target: fm.bearTarget,
          delta: item.bearDownside,
          summary: fm.bearCaseSummary,
          accent: "border-rose-300 dark:border-rose-900 bg-rose-50/40 dark:bg-rose-950/20",
          deltaColor: "text-rose-700 dark:text-rose-400",
        },
        {
          label: "Base Case (Anchor)",
          target: fm.baseTarget,
          delta: item.impliedUpside,
          summary: fm.baseCaseSummary,
          accent: "border-zinc-900 dark:border-zinc-300 bg-zinc-50 dark:bg-zinc-900/60",
          deltaColor:
            (item.impliedUpside ?? 0) >= 0
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-rose-700 dark:text-rose-400",
        },
        {
          label: "Bull Case",
          target: fm.bullTarget,
          delta: item.bullUpside,
          summary: fm.bullCaseSummary,
          accent: "border-emerald-300 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20",
          deltaColor: "text-emerald-700 dark:text-emerald-400",
        },
      ];

  return (
    <section className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5 mb-4">
        <div>
          <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Bull / Base / Bear Valuation Targets (
            {isShort ? "Linear Short Equity from Current" : "Underlying Equity from Current"})
          </h2>
          {payoff && (
            <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
              {payoff.strategyType === "collar"
                ? `Note: Collared payoff is floored at $${payoff.putStrike?.toFixed(0)} and capped at $${payoff.callStrike?.toFixed(0)} (+42.4% / -11.4% from $${payoff.entryPrice.toFixed(0)} entry; see chart below).`
                : `Note: Linear equity moves shown above; Put Butterfly (+$${payoff.upperPutStrike}/-2×$${payoff.middlePutStrike}/+$${payoff.lowerPutStrike}) payoff is nonlinear and capped above $${payoff.upperPutStrike} (see chart below).`}
            </p>
          )}
        </div>
        <span className="text-[11px] font-mono text-zinc-600 dark:text-zinc-300">
          Underlying Skew:{" "}
          <strong>
            {item.skewRatio !== null ? `${item.skewRatio.toFixed(2)}x` : "N/A"}
          </strong>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 tabular-nums">
        {scenarios.map((s) => (
          <div key={s.label} className={`rounded border p-4 ${s.accent}`}>
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                {s.label}
              </span>
              <span className={`text-xs font-mono font-bold ${s.deltaColor}`}>
                {formatPercent(s.delta)}
              </span>
            </div>
            <div className="text-2xl font-mono font-bold text-ink dark:text-white mt-1.5">
              {formatCurrency(s.target)}
            </div>
            <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 mt-2.5">
              {s.summary || "Scenario assumptions maintained in memo body."}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
