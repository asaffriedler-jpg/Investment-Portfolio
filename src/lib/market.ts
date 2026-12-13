import fs from "node:fs";
import path from "node:path";
import { ThesisDocument } from "./content";

const MARKET_DATA_PATH = path.join(process.cwd(), "data", "market_data.json");

export interface PricePoint {
  date: string;
  close: number;
}

export interface TickerMarketSnapshot {
  ticker: string;
  name: string;
  currency: string;
  price: number;
  previousClose: number | null;
  dayChangePct: number | null;
  marketCap: number | null;
  peTrailing: number | null;
  peForward: number | null;
  evToEbitda: number | null;
  fiftyTwoWeekHigh: number | null;
  fiftyTwoWeekLow: number | null;
  history1Y: PricePoint[];
}

export interface MarketDataStore {
  updatedAt: string;
  source: string;
  tickers: Record<string, TickerMarketSnapshot>;
}

export interface EnrichedThesis {
  thesis: ThesisDocument;
  market: TickerMarketSnapshot | null;
  marketUpdatedAt: string;
  isShort: boolean;
  currentPrice: number;
  impliedUpside: number | null;
  bullUpside: number | null;
  bearDownside: number | null;
  sinceEntryPct: number | null;
  skewRatio: number | null;
}

export interface PortfolioSummary {
  totalPositions: number;
  flagshipCount: number;
  automatedCount: number;
  longCount: number;
  shortCount: number;
  meanPnl: number | null;
  meanReturnToTarget: number | null;
}

export function getMarketData(): MarketDataStore {
  if (!fs.existsSync(MARKET_DATA_PATH)) {
    return { updatedAt: "", source: "unavailable", tickers: {} };
  }
  try {
    const raw = fs.readFileSync(MARKET_DATA_PATH, "utf8");
    const parsed = JSON.parse(raw) as MarketDataStore;
    return {
      updatedAt: parsed.updatedAt ?? "",
      source: parsed.source ?? "yfinance",
      tickers: parsed.tickers ?? {},
    };
  } catch {
    return { updatedAt: "", source: "parse-error", tickers: {} };
  }
}

export function enrichThesis(
  thesis: ThesisDocument,
  store: MarketDataStore
): EnrichedThesis {
  const ticker = thesis.frontmatter.ticker.toUpperCase();
  const market = store.tickers[ticker] ?? null;
  const currentPrice = market?.price ?? thesis.frontmatter.entryPrice;
  const isShort = thesis.frontmatter.rating.toLowerCase().includes("short");

  const baseTarget = thesis.frontmatter.baseTarget;
  const bullTarget = thesis.frontmatter.bullTarget;
  const bearTarget = thesis.frontmatter.bearTarget;
  const entryPrice = thesis.frontmatter.entryPrice;

  // Direction-adjusted underlying equity calculations:
  // Long: (Target - Current) / Current | P/L: (Current - Entry) / Entry
  // Short: (Current - Target) / Current | P/L: (Entry - Current) / Entry
  const impliedUpside =
    currentPrice > 0 && baseTarget > 0
      ? isShort
        ? (currentPrice - baseTarget) / currentPrice
        : (baseTarget - currentPrice) / currentPrice
      : null;

  const bullUpside =
    currentPrice > 0 && bullTarget > 0
      ? isShort
        ? (currentPrice - bullTarget) / currentPrice
        : (bullTarget - currentPrice) / currentPrice
      : null;

  const bearDownside =
    currentPrice > 0 && bearTarget > 0
      ? isShort
        ? (currentPrice - bearTarget) / currentPrice
        : (bearTarget - currentPrice) / currentPrice
      : null;

  const sinceEntryPct =
    entryPrice > 0 && currentPrice > 0
      ? isShort
        ? (entryPrice - currentPrice) / entryPrice
        : (currentPrice - entryPrice) / entryPrice
      : null;

  let skewRatio: number | null = null;
  if (isShort) {
    const favorable = bearDownside;
    const adverse = bullUpside;
    if (favorable !== null && adverse !== null && adverse < 0) {
      skewRatio = favorable / Math.abs(adverse);
    }
  } else if (bullUpside !== null && bearDownside !== null && bearDownside < 0) {
    skewRatio = bullUpside / Math.abs(bearDownside);
  }

  return {
    thesis,
    market,
    marketUpdatedAt: store.updatedAt,
    isShort,
    currentPrice,
    impliedUpside,
    bullUpside,
    bearDownside,
    sinceEntryPct,
    skewRatio,
  };
}

export function computePortfolioSummary(items: EnrichedThesis[]): PortfolioSummary {
  const flagshipCount = items.filter(
    (item) => item.thesis.frontmatter.coverageType === "flagship"
  ).length;
  const shortCount = items.filter((item) => item.isShort).length;
  const longCount = items.length - shortCount;

  const validPnl = items
    .map((item) => item.sinceEntryPct)
    .filter((v): v is number => v !== null);
  const meanPnl =
    validPnl.length > 0
      ? validPnl.reduce((acc, v) => acc + v, 0) / validPnl.length
      : null;

  const validUpsides = items
    .map((item) => item.impliedUpside)
    .filter((v): v is number => v !== null);
  const meanReturnToTarget =
    validUpsides.length > 0
      ? validUpsides.reduce((acc, v) => acc + v, 0) / validUpsides.length
      : null;

  return {
    totalPositions: items.length,
    flagshipCount,
    automatedCount: items.length - flagshipCount,
    longCount,
    shortCount,
    meanPnl,
    meanReturnToTarget,
  };
}
