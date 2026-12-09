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
  isShort: boolean;
  currentPrice: number;
  impliedUpside: number | null;
  bullUpside: number | null;
  bearDownside: number | null;
  sinceEntryPct: number | null;
  skewRatio: number | null;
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

  // Direction-aware return calculations:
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
    // For shorts, Bear case price drop = favorable upside; Bull case rally = adverse risk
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
    isShort,
    currentPrice,
    impliedUpside,
    bullUpside,
    bearDownside,
    sinceEntryPct,
    skewRatio,
  };
}
