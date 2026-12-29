"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { EnrichedThesis } from "@/lib/market";
import { formatCurrency, formatDayChange, formatPercent } from "@/lib/format";

type FilterMode = "all" | "flagship" | "automated";
type SortField = "ticker" | "pnl" | "upside";

export function CoverageTable({ items }: { items: EnrichedThesis[] }) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [sortBy, setSortBy] = useState<SortField>("ticker");

  const filtered = useMemo(() => {
    const base =
      filter === "all"
        ? items
        : items.filter((entry) => entry.thesis.frontmatter.coverageType === filter);

    return [...base].sort((a, b) => {
      if (sortBy === "pnl") {
        return (b.sinceEntryPct ?? -999) - (a.sinceEntryPct ?? -999);
      }
      if (sortBy === "upside") {
        return (b.impliedUpside ?? -999) - (a.impliedUpside ?? -999);
      }
      if (a.thesis.frontmatter.coverageType !== b.thesis.frontmatter.coverageType) {
        return a.thesis.frontmatter.coverageType === "flagship" ? -1 : 1;
      }
      return a.thesis.frontmatter.ticker.localeCompare(b.thesis.frontmatter.ticker);
    });
  }, [items, filter, sortBy]);

  return (
    <div className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-1.5">
          {(
            [
              { key: "all", label: `All Coverage (${items.length})` },
              {
                key: "flagship",
                label: `Flagship Pitches (${items.filter((i) => i.thesis.frontmatter.coverageType === "flagship").length})`,
              },
              {
                key: "automated",
                label: `AI-Monitored (${items.filter((i) => i.thesis.frontmatter.coverageType === "automated").length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider rounded transition-colors ${
                filter === tab.key
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
          <span>SORT:</span>
          {(
            [
              { key: "ticker", label: "Ticker" },
              { key: "pnl", label: "P/L Since Pitch" },
              { key: "upside", label: "Implied Return" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setSortBy(opt.key)}
              className={`px-2 py-0.5 rounded border ${
                sortBy === opt.key
                  ? "border-zinc-900 dark:border-zinc-300 text-ink dark:text-white"
                  : "border-transparent hover:border-zinc-300 dark:hover:border-zinc-700"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse tabular-nums">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <th className="py-2.5 px-4">Ticker / Company</th>
              <th className="py-2.5 px-3">Position / Structure</th>
              <th className="py-2.5 px-3">Pitch Date</th>
              <th className="py-2.5 px-3 text-right">Pitch Price</th>
              <th className="py-2.5 px-3 text-right">Current</th>
              <th className="py-2.5 px-3 text-right">P/L Since Pitch</th>
              <th className="py-2.5 px-3 text-right">Base PT</th>
              <th className="py-2.5 px-4 text-right">Return to PT</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
            {filtered.map((item) => {
              const fm = item.thesis.frontmatter;
              const dayChange = item.market?.dayChangePct ?? null;
              const pnlPos = (item.sinceEntryPct ?? 0) >= 0;
              const upsidePos = (item.impliedUpside ?? 0) >= 0;

              return (
                <tr
                  key={item.thesis.slug}
                  className="hover:bg-zinc-50/90 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3 px-4">
                    <Link
                      href={`/research/${item.thesis.slug}`}
                      className="group block"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-ink dark:text-white group-hover:underline">
                          {fm.ticker}
                        </span>
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          {fm.supplyChainTier ?? fm.sector}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-zinc-800 dark:text-zinc-200 mt-0.5">
                        {fm.company}
                      </div>
                    </Link>
                  </td>

                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider border ${
                        item.isShort
                          ? "bg-rose-50 text-rose-900 border-rose-300 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-800"
                          : "bg-emerald-50 text-emerald-900 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800"
                      }`}
                    >
                      {fm.rating}
                    </span>
                    <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
                      {fm.instrument ?? `${fm.conviction} Conviction`}
                    </div>
                  </td>

                  <td className="py-3 px-3 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    <div>{fm.entryDate || "—"}</div>
                    {fm.horizon && (
                      <div className="text-[10px] text-zinc-500">{fm.horizon}</div>
                    )}
                  </td>

                  <td className="py-3 px-3 text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    {formatCurrency(fm.entryPrice)}
                  </td>

                  <td className="py-3 px-3 text-right font-mono text-xs">
                    <div className="font-semibold text-ink dark:text-white">
                      {formatCurrency(item.currentPrice)}
                    </div>
                    {dayChange !== null && (
                      <div
                        className={`text-[10px] ${
                          dayChange >= 0
                            ? "text-emerald-700 dark:text-emerald-400"
                            : "text-rose-700 dark:text-rose-400"
                        }`}
                      >
                        {formatDayChange(dayChange)}
                      </div>
                    )}
                  </td>

                  <td className="py-3 px-3 text-right font-mono text-xs font-semibold">
                    <span
                      className={
                        pnlPos
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-700 dark:text-rose-400"
                      }
                    >
                      {formatPercent(item.sinceEntryPct)}
                    </span>
                    {fm.optionPayoff && (
                      <div className="text-[10px] font-normal text-zinc-500 dark:text-zinc-400">
                        Underlying Eq.
                      </div>
                    )}
                  </td>

                  <td className="py-3 px-3 text-right font-mono text-xs font-medium text-ink dark:text-zinc-100">
                    {formatCurrency(fm.baseTarget)}
                  </td>

                  <td className="py-3 px-4 text-right font-mono text-xs font-semibold">
                    <span
                      className={
                        upsidePos
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-700 dark:text-rose-400"
                      }
                    >
                      {formatPercent(item.impliedUpside)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
