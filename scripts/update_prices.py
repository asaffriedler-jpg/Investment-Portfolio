#!/usr/bin/env python3
"""
Deterministic market data updater (Zero LLM cost).

Reads all tracked tickers from /content/theses/*.md frontmatter, fetches live quotes,
valuation multiples, and 1-year weekly price history via yfinance, and writes
/data/market_data.json.
"""

from __future__ import annotations

import argparse
import json
import math
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import yaml
import yfinance as yf

REPO_ROOT = Path(__file__).resolve().parent.parent
THESES_DIR = REPO_ROOT / "content" / "theses"
DRAFTS_DIR = REPO_ROOT / "data" / "draft_pitches"
MARKET_DATA_PATH = REPO_ROOT / "data" / "market_data.json"


def _clean_number(value: Any, decimals: int = 2) -> float | None:
    if value is None:
        return None
    try:
        num = float(value)
    except (TypeError, ValueError):
        return None
    if math.isnan(num) or math.isinf(num):
        return None
    return round(num, decimals)


def _clean_int(value: Any) -> int | None:
    if value is None:
        return None
    try:
        num = float(value)
    except (TypeError, ValueError):
        return None
    if math.isnan(num) or math.isinf(num):
        return None
    return int(num)


def extract_tracked_tickers(include_drafts: bool = False) -> list[str]:
    tickers: set[str] = set()
    folders = (THESES_DIR, DRAFTS_DIR) if include_drafts else (THESES_DIR,)
    for folder in folders:
        if not folder.exists():
            continue
        for md_file in sorted(folder.glob("*.md")):
            raw = md_file.read_text(encoding="utf-8")
            if not raw.startswith("---"):
                continue
            parts = raw.split("---", 2)
            if len(parts) < 3:
                continue
            frontmatter = yaml.safe_load(parts[1]) or {}
            ticker = str(frontmatter.get("ticker", "")).strip().upper()
            if ticker:
                tickers.add(ticker)
    return sorted(tickers)


def load_existing_store() -> dict[str, Any]:
    if not MARKET_DATA_PATH.exists():
        return {"updatedAt": "", "source": "yfinance", "tickers": {}}
    try:
        return json.loads(MARKET_DATA_PATH.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return {"updatedAt": "", "source": "yfinance", "tickers": {}}


def fetch_ticker_snapshot(symbol: str) -> dict[str, Any]:
    tk = yf.Ticker(symbol)
    info = tk.info or {}
    fast = getattr(tk, "fast_info", None)

    price = _clean_number(
        info.get("currentPrice")
        or info.get("regularMarketPrice")
        or (fast.get("lastPrice") if fast else None)
    )
    prev_close = _clean_number(
        info.get("previousClose")
        or info.get("regularMarketPreviousClose")
        or (fast.get("previousClose") if fast else None)
    )

    if price is None:
        recent = tk.history(period="5d", interval="1d")
        if not recent.empty:
            price = _clean_number(recent["Close"].iloc[-1])
            if len(recent) > 1 and prev_close is None:
                prev_close = _clean_number(recent["Close"].iloc[-2])

    day_change_pct = None
    if price is not None and prev_close is not None and prev_close > 0:
        day_change_pct = round(((price - prev_close) / prev_close) * 100.0, 2)

    hist_df = tk.history(period="1y", interval="1wk")
    history_points: list[dict[str, Any]] = []
    if not hist_df.empty:
        for idx, row in hist_df.iterrows():
            close_val = _clean_number(row.get("Close"))
            if close_val is not None:
                history_points.append(
                    {"date": idx.strftime("%Y-%m-%d"), "close": close_val}
                )

    return {
        "ticker": symbol,
        "name": info.get("shortName") or info.get("longName") or symbol,
        "currency": info.get("currency") or "USD",
        "price": price,
        "previousClose": prev_close,
        "dayChangePct": day_change_pct,
        "marketCap": _clean_int(info.get("marketCap")),
        "peTrailing": _clean_number(info.get("trailingPE")),
        "peForward": _clean_number(info.get("forwardPE")),
        "evToEbitda": _clean_number(info.get("enterpriseToEbitda")),
        "fiftyTwoWeekHigh": _clean_number(info.get("fiftyTwoWeekHigh")),
        "fiftyTwoWeekLow": _clean_number(info.get("fiftyTwoWeekLow")),
        "history1Y": history_points,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch yfinance quotes for tracked theses.")
    parser.add_argument(
        "--include-drafts",
        action="store_true",
        help="Also fetch tickers staged in data/draft_pitches/*.md",
    )
    args = parser.parse_args()

    tickers = extract_tracked_tickers(include_drafts=args.include_drafts)
    if not tickers:
        print("No tickers found in content/theses/*.md; nothing to update.")
        return 0

    existing = load_existing_store()
    existing_tickers = existing.get("tickers", {})
    # Prune tickers no longer published in content/theses/*.md
    updated_tickers: dict[str, Any] = {}

    for symbol in tickers:
        try:
            snapshot = fetch_ticker_snapshot(symbol)
            if snapshot.get("price") is None and symbol in existing_tickers:
                print(f"[WARN] Missing live price for {symbol}; retaining cached snapshot.")
                updated_tickers[symbol] = existing_tickers[symbol]
                continue
            updated_tickers[symbol] = snapshot
            print(f"[OK] {symbol}: price={snapshot.get('price')} ({snapshot.get('dayChangePct')}%)")
        except Exception as exc:
            print(f"[ERROR] Failed fetching {symbol}: {exc}")
            if symbol in existing_tickers:
                print(f"        Retaining cached snapshot for {symbol}.")
                updated_tickers[symbol] = existing_tickers[symbol]

    payload = {
        "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": "yfinance",
        "tickers": updated_tickers,
    }

    MARKET_DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    MARKET_DATA_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {MARKET_DATA_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
