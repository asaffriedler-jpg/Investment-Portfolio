"use client";

import { useMemo, useState } from "react";
import type { OptionPayoffConfig } from "@/lib/content";

interface PayoffPoint {
  price: number;
  strategyY: number;
  comparisonY: number;
  strategyDollar: number;
  comparisonDollar: number;
}

function evaluatePrice(price: number, config: OptionPayoffConfig): PayoffPoint {
  const { entryPrice } = config;

  if (config.strategyType === "collar") {
    const putK = config.putStrike ?? config.bearPrice;
    const callK = config.callStrike ?? config.basePrice;
    const stockDollar = price - entryPrice;
    const stockPct = (stockDollar / entryPrice) * 100;
    const collaredPrice = Math.min(callK, Math.max(putK, price));
    const collarDollar = collaredPrice - entryPrice;
    const collarPct = (collarDollar / entryPrice) * 100;

    return {
      price,
      strategyY: collarPct,
      comparisonY: stockPct,
      strategyDollar: collarDollar,
      comparisonDollar: stockDollar,
    };
  }

  // put_bwb: +1x upperPutStrike / -2x middlePutStrike / +1x lowerPutStrike
  const kHigh = config.upperPutStrike ?? 100;
  const kMid = config.middlePutStrike ?? 80;
  const kLow = config.lowerPutStrike ?? 70;
  const debit = config.estimatedDebit ?? 2.0;

  const shortDollar = entryPrice - price;
  const intrinsic =
    Math.max(0, kHigh - price) -
    2 * Math.max(0, kMid - price) +
    Math.max(0, kLow - price);
  const bwbDollar = intrinsic - debit;

  return {
    price,
    strategyY: bwbDollar,
    comparisonY: shortDollar,
    strategyDollar: bwbDollar,
    comparisonDollar: shortDollar,
  };
}

function computeChartData(config: OptionPayoffConfig, currentPrice?: number) {
  const { entryPrice, bearPrice, basePrice, bullPrice } = config;

  let minP =
    config.strategyType === "collar"
      ? Math.max(1, Math.floor((Math.min(bearPrice, config.putStrike ?? bearPrice) * 0.82) / 5) * 5)
      : Math.max(1, Math.floor((Math.min(bearPrice, config.lowerPutStrike ?? 70) * 0.78) / 5) * 5);

  let maxP =
    config.strategyType === "collar"
      ? Math.ceil((Math.max(bullPrice, config.callStrike ?? bullPrice) * 1.08) / 5) * 5
      : Math.ceil((Math.max(bullPrice, config.upperPutStrike ?? 100) * 1.1) / 5) * 5;

  if (currentPrice !== undefined && Number.isFinite(currentPrice)) {
    minP = Math.min(minP, Math.max(1, Math.floor((currentPrice * 0.94) / 5) * 5));
    maxP = Math.max(maxP, Math.ceil((currentPrice * 1.06) / 5) * 5);
  }

  // Uniform grid + exact kink & scenario prices so corners are razor-sharp
  const samplePrices = new Set<number>();
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    samplePrices.add(Number((minP + (i / steps) * (maxP - minP)).toFixed(2)));
  }

  const exactSpecials = [
    entryPrice,
    bearPrice,
    basePrice,
    bullPrice,
    config.putStrike,
    config.callStrike,
    config.upperPutStrike,
    config.middlePutStrike,
    config.lowerPutStrike,
  ];
  for (const val of exactSpecials) {
    if (val !== undefined && val >= minP && val <= maxP) {
      samplePrices.add(val);
    }
  }

  const points = Array.from(samplePrices)
    .sort((a, b) => a - b)
    .map((p) => evaluatePrice(p, config));

  const unit: "pct" | "usd" = config.strategyType === "collar" ? "pct" : "usd";

  const rawMarkers =
    config.strategyType === "collar"
      ? [
          { label: `Bear $${bearPrice.toFixed(0)}`, price: bearPrice, color: "#e11d48" },
          { label: `Put Floor $${(config.putStrike ?? bearPrice).toFixed(0)}`, price: config.putStrike ?? bearPrice, color: "#d97706" },
          { label: `Pitch $${entryPrice.toFixed(0)}`, price: entryPrice, color: "#64748b" },
          { label: `Base/Cap $${basePrice.toFixed(0)}`, price: basePrice, color: "#059669" },
          { label: `Bull $${bullPrice.toFixed(0)}`, price: bullPrice, color: "#0d9488" },
        ]
      : [
          { label: `Floor $${(config.lowerPutStrike ?? 70).toFixed(0)}`, price: config.lowerPutStrike ?? 70, color: "#0d9488" },
          { label: `Bear $${bearPrice.toFixed(0)}`, price: bearPrice, color: "#059669" },
          { label: `Base $${basePrice.toFixed(0)}`, price: basePrice, color: "#10b981" },
          { label: `Pitch $${entryPrice.toFixed(0)}`, price: entryPrice, color: "#64748b" },
          { label: `Bull $${bullPrice.toFixed(0)}`, price: bullPrice, color: "#e11d48" },
        ];

  return { points, minPrice: minP, maxPrice: maxP, unit, rawMarkers };
}

function formatAxisVal(val: number, unit: "pct" | "usd"): string {
  const sign = val > 0 ? "+" : val < 0 ? "-" : "";
  const abs = Math.abs(val);
  if (unit === "pct") return `${sign}${abs.toFixed(0)}%`;
  return `${sign}$${abs.toFixed(0)}`;
}

function formatDeltaVal(pt: PayoffPoint, which: "strategy" | "comparison", config: OptionPayoffConfig): string {
  const val = which === "strategy" ? pt.strategyDollar : pt.comparisonDollar;
  const sign = val > 0 ? "+" : val < 0 ? "-" : "";
  const abs = Math.abs(val);

  if (config.strategyType === "collar") {
    const pct = which === "strategy" ? pt.strategyY : pt.comparisonY;
    const pctSign = pct > 0 ? "+" : pct < 0 ? "-" : "";
    return `${pctSign}${Math.abs(pct).toFixed(1)}% (${sign}$${abs.toFixed(2)}/sh)`;
  }

  // put_bwb
  if (which === "strategy") {
    const debit = config.estimatedDebit ?? 2.0;
    const roi = (val / debit) * 100;
    const roiSign = roi > 0 ? "+" : roi < 0 ? "-" : "";
    return `${sign}$${abs.toFixed(2)}/sh (${roiSign}${Math.abs(roi).toFixed(0)}% on debit)`;
  }
  const shortPct = (val / config.entryPrice) * 100;
  const pctSign = shortPct > 0 ? "+" : shortPct < 0 ? "-" : "";
  return `${sign}$${abs.toFixed(2)}/sh (${pctSign}${Math.abs(shortPct).toFixed(1)}%)`;
}

export function PayoffChart({
  config,
  currentPrice,
}: {
  config: OptionPayoffConfig;
  currentPrice?: number;
}) {
  const { points, minPrice, maxPrice, unit, rawMarkers } = useMemo(
    () => computeChartData(config, currentPrice),
    [config, currentPrice]
  );

  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 760;
  const height = 340;
  const padL = 62;
  const padR = 26;
  const padT = 46;
  const padB = 46;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const allY = points.flatMap((p) => [p.strategyY, p.comparisonY, 0]);
  const rawMinY = Math.min(...allY);
  const rawMaxY = Math.max(...allY);
  const ySpan = rawMaxY - rawMinY || 1;
  const minY = rawMinY - ySpan * 0.1;
  const maxY = rawMaxY + ySpan * 0.1;

  const toX = (price: number) =>
    padL + ((price - minPrice) / (maxPrice - minPrice)) * plotW;
  const toY = (val: number) =>
    padT + ((maxY - val) / (maxY - minY)) * plotH;

  const strategyPath = points
    .map((p, idx) => `${idx === 0 ? "M" : "L"}${toX(p.price).toFixed(1)},${toY(p.strategyY).toFixed(1)}`)
    .join(" ");
  const comparisonPath = points
    .map((p, idx) => `${idx === 0 ? "M" : "L"}${toX(p.price).toFixed(1)},${toY(p.comparisonY).toFixed(1)}`)
    .join(" ");

  const yTicks = [minY, minY * 0.5, 0, maxY * 0.5, maxY].filter(
    (v, i, arr) => arr.findIndex((x) => Math.abs(x - v) < (maxY - minY) * 0.1) === i
  );

  // Evenly spaced X-axis dollar ticks (never collide)
  const xTickCount = 6;
  const xTicks = Array.from({ length: xTickCount + 1 }, (_, i) =>
    Math.round(minPrice + (i / xTickCount) * (maxPrice - minPrice))
  );

  // Collision-aware top marker staggering across 2 rows
  const markers = useMemo(() => {
    const sorted = [...rawMarkers]
      .filter((m) => m.price >= minPrice && m.price <= maxPrice)
      .sort((a, b) => a.price - b.price);

    const rowLastX = [-999, -999];
    return sorted.map((m) => {
      const x = toX(m.price);
      const gap0 = x - rowLastX[0];
      const gap1 = x - rowLastX[1];
      let row = 0;
      if (gap0 < 88) {
        row = gap1 >= gap0 ? 1 : 0;
      }
      rowLastX[row] = x;
      return { ...m, x, row };
    });
  }, [rawMarkers, minPrice, maxPrice]);

  const keyScenarios = [
    { name: "Bear Case", price: config.bearPrice, color: config.strategyType === "collar" ? "#e11d48" : "#059669" },
    { name: "Base Case", price: config.basePrice, color: "#10b981" },
    { name: "Bull Case", price: config.bullPrice, color: config.strategyType === "collar" ? "#0d9488" : "#e11d48" },
  ].map((sc) => ({
    ...sc,
    pt: evaluatePrice(sc.price, config),
  }));

  const activePoint = hoverIdx !== null ? points[hoverIdx] : null;

  return (
    <section className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5 mb-4">
        <div>
          <h2 className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Scenario Payoff Comparison: Share Price vs. Option Strategy
          </h2>
          {config.strategyType === "put_bwb" ? (
            <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
              Illustrative net entry debit: ${config.estimatedDebit?.toFixed(2) ?? "2.00"}/sh (verify live option chain)
            </p>
          ) : (
            <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
              Zero-cost collar comparison vs. uncollared common equity from ${config.entryPrice.toFixed(2)} pitch basis
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold">
            <span className="h-0.5 w-4 bg-emerald-600 dark:bg-emerald-400 inline-block" />
            {config.strategyLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
            <span className="h-0.5 w-4 border-t-2 border-dashed border-zinc-500 inline-block" />
            {config.comparisonLabel}
          </span>
          {currentPrice !== undefined && (
            <span className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-400 font-medium">
              <span className="h-0.5 w-4 border-t-2 border-dotted border-sky-600 inline-block" />
              Current: ${currentPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
          onMouseLeave={() => setHoverIdx(null)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * width;
            const targetPrice = minPrice + Math.min(1, Math.max(0, (relX - padL) / plotW)) * (maxPrice - minPrice);
            let bestIdx = 0;
            let bestDist = Infinity;
            for (let i = 0; i < points.length; i++) {
              const d = Math.abs(points[i].price - targetPrice);
              if (d < bestDist) {
                bestDist = d;
                bestIdx = i;
              }
            }
            setHoverIdx(bestIdx);
          }}
        >
          {/* Horizontal grid & Y labels */}
          {yTicks.map((val, i) => {
            const y = toY(val);
            const isZero = Math.abs(val) < 0.01;
            return (
              <g key={i}>
                <line
                  x1={padL}
                  x2={width - padR}
                  y1={y}
                  y2={y}
                  stroke={isZero ? "#71717a" : "#e4e4e7"}
                  strokeWidth={isZero ? 1.2 : 0.7}
                  className={isZero ? "dark:stroke-zinc-500" : "dark:stroke-zinc-800"}
                />
                <text
                  x={padL - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-zinc-500 dark:fill-zinc-400 text-[10px] font-mono"
                >
                  {formatAxisVal(val, unit)}
                </text>
              </g>
            );
          })}

          {/* Clean, non-overlapping bottom X-axis ticks */}
          {xTicks.map((priceTick, i) => {
            const x = toX(priceTick);
            return (
              <g key={i}>
                <line
                  x1={x}
                  x2={x}
                  y1={height - padB}
                  y2={height - padB + 4}
                  stroke="#a1a1aa"
                  strokeWidth={0.8}
                />
                <text
                  x={x}
                  y={height - padB + 16}
                  textAnchor="middle"
                  className="fill-zinc-500 dark:fill-zinc-400 text-[10px] font-mono"
                >
                  ${priceTick}
                </text>
              </g>
            );
          })}

          {/* Staggered vertical scenario guides (top labels only, zero overlap) */}
          {markers.map((m) => {
            const labelY = m.row === 0 ? 15 : 31;
            return (
              <g key={m.label}>
                <line
                  x1={m.x}
                  x2={m.x}
                  y1={labelY + 4}
                  y2={height - padB}
                  stroke={m.color}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  opacity={0.5}
                />
                <text
                  x={m.x}
                  y={labelY}
                  textAnchor="middle"
                  fill={m.color}
                  className="text-[10px] font-mono font-semibold"
                >
                  {m.label}
                </text>
              </g>
            );
          })}

          {/* Optional live price line */}
          {currentPrice !== undefined &&
            currentPrice >= minPrice &&
            currentPrice <= maxPrice && (
              <line
                x1={toX(currentPrice)}
                x2={toX(currentPrice)}
                y1={padT}
                y2={height - padB}
                stroke="#0284c7"
                strokeWidth={1.2}
                strokeDasharray="2 2"
                opacity={0.65}
              />
            )}

          {/* Unhedged comparison line */}
          <path
            d={comparisonPath}
            fill="none"
            stroke="#71717a"
            strokeWidth={2}
            strokeDasharray="6 4"
          />

          {/* Option strategy line */}
          <path
            d={strategyPath}
            fill="none"
            stroke="#059669"
            strokeWidth={2.8}
          />

          {/* Highlight dots on option curve for Bear / Base / Bull */}
          {keyScenarios.map((sc) => (
            <circle
              key={sc.name}
              cx={toX(sc.price)}
              cy={toY(sc.pt.strategyY)}
              r={4}
              fill={sc.color}
              stroke="#ffffff"
              strokeWidth={1.2}
            />
          ))}

          {/* Interactive crosshair */}
          {activePoint && (
            <g>
              <line
                x1={toX(activePoint.price)}
                x2={toX(activePoint.price)}
                y1={padT}
                y2={height - padB}
                stroke="#18181b"
                strokeWidth={1}
                className="dark:stroke-zinc-200"
              />
              <circle
                cx={toX(activePoint.price)}
                cy={toY(activePoint.strategyY)}
                r={5}
                fill="#059669"
              />
              <circle
                cx={toX(activePoint.price)}
                cy={toY(activePoint.comparisonY)}
                r={4.2}
                fill="#71717a"
              />
            </g>
          )}

          {/* Bottom axis caption */}
          <text
            x={padL + plotW / 2}
            y={height - 6}
            textAnchor="middle"
            className="fill-zinc-500 dark:fill-zinc-400 text-[10px] font-mono uppercase tracking-wider"
          >
            Share Price at Expiration (Hover Anywhere to Inspect Exact P/L)
          </text>
        </svg>

        {activePoint && (
          <div className="mt-2 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 px-3 py-2 flex flex-wrap items-center justify-between gap-3 text-xs font-mono tabular-nums">
            <span>
              Share Price: <strong>${activePoint.price.toFixed(2)}</strong>
            </span>
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
              {config.strategyLabel}: {formatDeltaVal(activePoint, "strategy", config)}
            </span>
            <span className="text-zinc-600 dark:text-zinc-300">
              {config.comparisonLabel}: {formatDeltaVal(activePoint, "comparison", config)}
            </span>
          </div>
        )}
      </div>

      {/* Exact Bear / Base / Bull comparison cards */}
      <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-3 gap-3 tabular-nums">
        {keyScenarios.map((sc) => (
          <div
            key={sc.name}
            className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 px-3.5 py-2.5 text-xs font-mono"
          >
            <div className="text-zinc-500 dark:text-zinc-400 uppercase text-[10px]">
              {sc.name} (${sc.price.toFixed(2)})
            </div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="text-zinc-600 dark:text-zinc-400">Option Strategy:</span>
              <span
                className={`font-bold text-right ${
                  sc.pt.strategyDollar >= 0
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-rose-700 dark:text-rose-400"
                }`}
              >
                {formatDeltaVal(sc.pt, "strategy", config)}
              </span>
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className="text-zinc-500 dark:text-zinc-500">Unhedged Stock:</span>
              <span className="text-zinc-700 dark:text-zinc-300 text-right">
                {formatDeltaVal(sc.pt, "comparison", config)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
