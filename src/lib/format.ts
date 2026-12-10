export function formatCurrency(value: number | null | undefined, currency = "USD"): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "—";
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatMarketCap(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "—";
  }
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(1)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
  return `$${value.toLocaleString("en-US")}`;
}

export function formatMultiple(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value) || value <= 0) {
    return "N/M";
  }
  return `${value.toFixed(1)}x`;
}

export function formatPercent(value: number | null | undefined, includePlus = true): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "—";
  }
  const sign = includePlus && value > 0 ? "+" : "";
  return `${sign}${(value * 100).toFixed(1)}%`;
}

export function formatDayChange(valuePct: number | null | undefined): string {
  if (valuePct === null || valuePct === undefined || Number.isNaN(valuePct)) {
    return "—";
  }
  const sign = valuePct > 0 ? "+" : "";
  return `${sign}${valuePct.toFixed(2)}%`;
}
