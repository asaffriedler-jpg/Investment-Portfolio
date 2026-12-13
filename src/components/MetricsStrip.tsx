import type { EnrichedThesis } from "@/lib/market";
import {
  formatCurrency,
  formatDayChange,
  formatMarketCap,
  formatMultiple,
  formatPercent,
} from "@/lib/format";

function PriceSparkline({ points }: { points: { date: string; close: number }[] }) {
  if (!points || points.length < 2) {
    return (
      <div className="h-12 flex items-center text-[11px] font-mono text-zinc-400">
        No 1Y history
      </div>
    );
  }

  const width = 220;
  const height = 48;
  const pad = 3;
  const values = points.map((p) => p.close);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  const coords = points
    .map((pt, idx) => {
      const x = pad + (idx / (points.length - 1)) * (width - pad * 2);
      const y = height - pad - ((pt.close - min) / span) * (height - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const positive = values[values.length - 1] >= values[0];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-12 overflow-visible"
      aria-label="1-Year price trend"
    >
      <polyline
        fill="none"
        stroke={positive ? "#059669" : "#e11d48"}
        strokeWidth="1.75"
        points={coords}
      />
    </svg>
  );
}

export function MetricsStrip({ item }: { item: EnrichedThesis }) {
  const { market, thesis, currentPrice, sinceEntryPct } = item;
  const fm = thesis.frontmatter;
  const dayChange = market?.dayChangePct ?? null;

  const low52 = market?.fiftyTwoWeekLow ?? null;
  const high52 = market?.fiftyTwoWeekHigh ?? null;
  const rangePct =
    low52 !== null && high52 !== null && high52 > low52
      ? Math.min(100, Math.max(0, ((currentPrice - low52) / (high52 - low52)) * 100))
      : null;

  const formattedStamp = item.marketUpdatedAt
    ? new Date(item.marketUpdatedAt).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZoneName: "short",
      })
    : "Snapshot";

  return (
    <section className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5 mb-4">
        <div>
          <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Live Market Snapshot &amp; Underlying Equity P/L
          </h2>
          <p className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
            Quote Timestamp: {formattedStamp} · Underlying equity basis (excludes option premiums / CDS carry)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
          <span className="text-zinc-500 dark:text-zinc-400">
            Pitch Date: <strong className="text-ink dark:text-zinc-200">{fm.entryDate}</strong> · Ref:{" "}
            <strong className="text-ink dark:text-zinc-200">{formatCurrency(fm.entryPrice)}</strong>
          </span>
          <span
            className={`px-2 py-0.5 rounded font-semibold ${
              (sinceEntryPct ?? 0) >= 0
                ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                : "bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
            }`}
          >
            Underlying P/L: {formatPercent(sinceEntryPct)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center tabular-nums">
        <div>
          <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-zinc-400">
            Current Price
          </div>
          <div className="text-xl font-mono font-bold text-ink dark:text-white mt-0.5">
            {formatCurrency(currentPrice)}
          </div>
          <div
            className={`text-xs font-mono ${
              (dayChange ?? 0) >= 0
                ? "text-emerald-700 dark:text-emerald-400"
                : "text-rose-700 dark:text-rose-400"
            }`}
          >
            {formatDayChange(dayChange)} (1D)
          </div>
        </div>

        <div>
          <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-zinc-400">
            Market Cap
          </div>
          <div className="text-base font-mono font-semibold text-ink dark:text-zinc-100 mt-1">
            {formatMarketCap(market?.marketCap)}
          </div>
        </div>

        <div>
          <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-zinc-400">
            P/E (TTM / Fwd)
          </div>
          <div className="text-base font-mono font-semibold text-ink dark:text-zinc-100 mt-1">
            {formatMultiple(market?.peTrailing)} / {formatMultiple(market?.peForward)}
          </div>
        </div>

        <div>
          <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-zinc-400">
            EV / EBITDA
          </div>
          <div className="text-base font-mono font-semibold text-ink dark:text-zinc-100 mt-1">
            {formatMultiple(market?.evToEbitda)}
          </div>
        </div>

        <div>
          <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-zinc-400">
            52W Range
          </div>
          <div className="mt-1.5">
            <div className="flex justify-between text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
              <span>{formatCurrency(low52)}</span>
              <span>{formatCurrency(high52)}</span>
            </div>
            <div className="mt-1 h-1.5 w-full rounded bg-zinc-200 dark:bg-zinc-800 relative">
              {rangePct !== null && (
                <div
                  className="absolute top-1/2 -translate-y-1/2 h-2.5 w-1.5 rounded-sm bg-ink dark:bg-white"
                  style={{ left: `calc(${rangePct}% - 3px)` }}
                />
              )}
            </div>
          </div>
        </div>

        <div>
          <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-zinc-400 mb-1">
            1Y Price Path
          </div>
          <PriceSparkline points={market?.history1Y ?? []} />
        </div>
      </div>
    </section>
  );
}
