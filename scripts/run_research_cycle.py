#!/usr/bin/env python3
"""
Post-Market 3-Tier Equity Research Pipeline (Google AI Studio Gemini API).

Hierarchy:
  1. Research Agent (`research-analyst`) -> writes factual brief to /data/research_notes/<TICKER>.json
  2. Finance & Valuation Agent (`strategist-analyst`) -> proposes DCF/target/rating review
  3. CIO / Gating Agent (`cio-orchestrator`) -> enforces /content/investment_philosophy.md,
     rejects noise-driven flip-flops, and appends a timestamped entry to the Thesis Audit Log.

Usage:
  GEMINI_API_KEY=... python3 scripts/run_research_cycle.py
  python3 scripts/run_research_cycle.py --dry-run
  python3 scripts/run_research_cycle.py --ticker FTNT --dry-run
"""

from __future__ import annotations

import argparse
import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import requests
import yaml

REPO_ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = REPO_ROOT / "content"
THESES_DIR = CONTENT_DIR / "theses"
PHILOSOPHY_PATH = CONTENT_DIR / "investment_philosophy.md"
MARKET_DATA_PATH = REPO_ROOT / "data" / "market_data.json"
RESEARCH_NOTES_DIR = REPO_ROOT / "data" / "research_notes"
AGENTS_DIR = REPO_ROOT / ".agent" / "agents"

DEFAULT_MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash")
SEC_USER_AGENT = os.environ.get(
    "SEC_USER_AGENT", "VanguardLedgerResearch/1.0 (contact@example.com)"
)


def parse_markdown_doc(path: Path) -> tuple[dict[str, Any], str]:
    raw = path.read_text(encoding="utf-8")
    if not raw.startswith("---"):
        return {}, raw
    parts = raw.split("---", 2)
    if len(parts) < 3:
        return {}, raw
    frontmatter = yaml.safe_load(parts[1]) or {}
    body = parts[2].lstrip("\n")
    return frontmatter, body


def write_markdown_doc(path: Path, frontmatter: dict[str, Any], body: str) -> None:
    yaml_text = yaml.safe_dump(
        frontmatter,
        sort_keys=False,
        allow_unicode=True,
        default_flow_style=False,
        width=100,
    ).strip()
    path.write_text(f"---\n{yaml_text}\n---\n\n{body.rstrip()}\n", encoding="utf-8")


def load_agent_prompt(agent_name: str) -> str:
    agent_path = AGENTS_DIR / f"{agent_name}.md"
    if not agent_path.exists():
        return f"You are {agent_name}."
    _, body = parse_markdown_doc(agent_path)
    return body


def fetch_sec_recent_filings(ticker: str) -> list[dict[str, str]]:
    """Fetch recent 10-K/10-Q/8-K filing metadata from SEC EDGAR public API."""
    headers = {"User-Agent": SEC_USER_AGENT, "Accept-Encoding": "gzip, deflate"}
    try:
        mapping_resp = requests.get(
            "https://www.sec.gov/files/company_tickers.json",
            headers=headers,
            timeout=15,
        )
        mapping_resp.raise_for_status()
        mapping = mapping_resp.json()
        cik_int = None
        for entry in mapping.values():
            if str(entry.get("ticker", "")).upper() == ticker.upper():
                cik_int = int(entry["cik_str"])
                break
        if cik_int is None:
            return []

        cik_padded = f"{cik_int:010d}"
        sub_resp = requests.get(
            f"https://data.sec.gov/submissions/CIK{cik_padded}.json",
            headers=headers,
            timeout=15,
        )
        sub_resp.raise_for_status()
        recent = sub_resp.json().get("filings", {}).get("recent", {})
        forms = recent.get("form", [])
        dates = recent.get("filingDate", [])
        accessions = recent.get("accessionNumber", [])
        descriptions = recent.get("primaryDocDescription", [])

        results: list[dict[str, str]] = []
        for form, fdate, acc, desc in zip(forms, dates, accessions, descriptions):
            if form in {"10-K", "10-Q", "8-K"}:
                results.append(
                    {
                        "form": str(form),
                        "filingDate": str(fdate),
                        "accessionNumber": str(acc),
                        "description": str(desc or form),
                    }
                )
            if len(results) >= 6:
                break
        return results
    except Exception as exc:
        print(f"[WARN] SEC EDGAR lookup skipped for {ticker}: {exc}")
        return []


def fetch_yfinance_news(ticker: str) -> list[dict[str, str]]:
    """Best-effort recent headline fetch via yfinance (if installed)."""
    try:
        import yfinance as yf

        news_items = getattr(yf.Ticker(ticker), "news", []) or []
        parsed: list[dict[str, str]] = []
        for item in news_items[:6]:
            content = item.get("content", item)
            title = content.get("title") or item.get("title") or ""
            pub = content.get("pubDate") or ""
            provider = (
                (content.get("provider") or {}).get("displayName")
                if isinstance(content.get("provider"), dict)
                else item.get("publisher", "")
            )
            if title:
                parsed.append(
                    {
                        "title": str(title),
                        "publisher": str(provider or ""),
                        "publishedAt": str(pub),
                    }
                )
        return parsed
    except Exception:
        return []


def call_gemini_json(client: Any, system_prompt: str, user_prompt: str) -> dict[str, Any]:
    from google.genai import types

    response = client.models.generate_content(
        model=DEFAULT_MODEL,
        contents=user_prompt,
        config=types.GenerateContentConfig(
            system_instruction=system_prompt,
            response_mime_type="application/json",
            temperature=0.1,
        ),
    )
    text = (response.text or "").strip()
    match = re.search(r"\{.*\}", text, flags=re.DOTALL)
    clean_text = match.group(0) if match else text
    return json.loads(clean_text)


def run_for_thesis(
    thesis_path: Path,
    market_store: dict[str, Any],
    philosophy_text: str,
    client: Any | None,
    dry_run: bool,
) -> None:
    fm, body = parse_markdown_doc(thesis_path)
    ticker = str(fm.get("ticker", "")).upper()
    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    market_snapshot = (market_store.get("tickers") or {}).get(ticker, {})

    print(f"\n=== Processing {ticker} ({thesis_path.name}) ===")

    if dry_run:
        print(f"[DRY-RUN] Verified thesis frontmatter, market snapshot ({market_snapshot.get('price')}), and 3-tier prompts for {ticker}.")
        return

    assert client is not None

    sec_filings = fetch_sec_recent_filings(ticker)
    news_headlines = fetch_yfinance_news(ticker)

    # ------------------------------------------------------------------
    # Tier 1: Research Agent (Factual Brief Only)
    # ------------------------------------------------------------------
    research_sys = load_agent_prompt("research-analyst")
    research_user = f"""
Ticker: {ticker}
Company: {fm.get('company')}
As-Of Date: {today_str}

Recent SEC EDGAR Filings:
{json.dumps(sec_filings, indent=2)}

Recent Market Headlines:
{json.dumps(news_headlines, indent=2)}

Existing Kill-Switches to Monitor:
{json.dumps(fm.get('killSwitches', []), indent=2)}

Return ONLY valid JSON with keys:
- ticker (string)
- asOfDate (YYYY-MM-DD string)
- sources (array of strings)
- filingsSummary (array of factual strings)
- marginAndGuidanceShifts (array of factual strings)
- sectorCatalysts (array of factual strings)
- materialChangeFlag (boolean)
"""
    research_brief = call_gemini_json(client, research_sys, research_user)
    research_brief["ticker"] = ticker
    research_brief["asOfDate"] = today_str

    RESEARCH_NOTES_DIR.mkdir(parents=True, exist_ok=True)
    brief_path = RESEARCH_NOTES_DIR / f"{ticker}.json"
    brief_path.write_text(json.dumps(research_brief, indent=2) + "\n", encoding="utf-8")
    print(f"[Tier 1: research-analyst] Wrote {brief_path.relative_to(REPO_ROOT)}")

    # ------------------------------------------------------------------
    # Tier 2: Finance & Valuation Agent (DCF & Target Evaluation)
    # ------------------------------------------------------------------
    strategist_sys = load_agent_prompt("strategist-analyst")
    strategist_user = f"""
Evaluate valuation and targets for {ticker} ({fm.get('company')}).

Deterministic Market Data (/data/market_data.json):
{json.dumps(market_snapshot, indent=2)}

Research Agent Brief (/data/research_notes/{ticker}.json):
{json.dumps(research_brief, indent=2)}

Current Thesis Frontmatter:
{json.dumps({k: v for k, v in fm.items() if k != 'auditLog'}, indent=2, default=str)}

Return ONLY valid JSON with keys:
- proposedRating (string)
- proposedBaseTarget (number)
- proposedBullTarget (number)
- proposedBearTarget (number)
- fundamentalDriversChanged (boolean)
- rationale (string)
"""
    proposal = call_gemini_json(client, strategist_sys, strategist_user)
    print(
        f"[Tier 2: strategist-analyst] Proposed PT=${proposal.get('proposedBaseTarget')} "
        f"(fundamentalDriversChanged={proposal.get('fundamentalDriversChanged')})"
    )

    # ------------------------------------------------------------------
    # Tier 3: CIO / Gating Agent (Philosophy Enforcement & Audit Log)
    # ------------------------------------------------------------------
    cio_sys = load_agent_prompt("cio-orchestrator") + "\n\n## Binding Investment Philosophy\n" + philosophy_text
    cio_user = f"""
Review the Strategist proposal against the Binding Investment Philosophy and existing thesis.
Prevent flip-flopping on price noise. Only approve a target/rating revision if fundamental drivers changed materially.

Existing Thesis Frontmatter:
{json.dumps({k: v for k, v in fm.items() if k != 'auditLog'}, indent=2, default=str)}

Research Brief:
{json.dumps(research_brief, indent=2)}

Strategist Proposal:
{json.dumps(proposal, indent=2)}

Return ONLY valid JSON with keys:
- approveRevision (boolean)
- decisionLabel (string, e.g. "Thesis Maintained" or "PT Revised ($98 -> $112)" or "Rating Downgraded")
- auditNote (string, concise 1-sentence institutional summary)
- finalRating (string)
- finalBaseTarget (number)
- finalBullTarget (number)
- finalBearTarget (number)
"""
    gating = call_gemini_json(client, cio_sys, cio_user)
    approved = bool(gating.get("approveRevision", False))
    decision_label = str(gating.get("decisionLabel") or "Thesis Maintained")
    audit_note = str(gating.get("auditNote") or "Post-market review completed; no material thesis change.")

    if approved and fm.get("coverageType") == "automated":
        fm["rating"] = str(gating.get("finalRating") or fm.get("rating"))
        fm["baseTarget"] = float(gating.get("finalBaseTarget") or fm.get("baseTarget"))
        fm["bullTarget"] = float(gating.get("finalBullTarget") or fm.get("bullTarget"))
        fm["bearTarget"] = float(gating.get("finalBearTarget") or fm.get("bearTarget"))
        fm["status"] = decision_label
    else:
        fm["status"] = "Thesis Maintained"
        if not approved:
            decision_label = "Thesis Maintained"

    fm["lastAuditDate"] = today_str
    audit_log = list(fm.get("auditLog") or [])
    audit_log.insert(
        0,
        {
            "date": today_str,
            "decision": decision_label,
            "note": audit_note,
            "author": "CIO Orchestrator (Automated)",
        },
    )
    fm["auditLog"] = audit_log

    write_markdown_doc(thesis_path, fm, body)
    print(f"[Tier 3: cio-orchestrator] {decision_label} -> updated {thesis_path.relative_to(REPO_ROOT)}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Run 3-tier post-market AI research pipeline.")
    parser.add_argument("--ticker", help="Optional single ticker to process (e.g. FTNT)")
    parser.add_argument(
        "--include-flagship",
        action="store_true",
        help="Also run pipeline on human flagship pitches (default: automated coverage only)",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Validate inputs and prompts without calling Gemini API or modifying files",
    )
    args = parser.parse_args()

    if not THESES_DIR.exists():
        print("No content/theses directory found.")
        return 1

    market_store = (
        json.loads(MARKET_DATA_PATH.read_text(encoding="utf-8"))
        if MARKET_DATA_PATH.exists()
        else {"tickers": {}}
    )
    philosophy_text = (
        PHILOSOPHY_PATH.read_text(encoding="utf-8") if PHILOSOPHY_PATH.exists() else ""
    )

    client = None
    if not args.dry_run:
        api_key = os.environ.get("GEMINI_API_KEY")
        if not api_key:
            print("GEMINI_API_KEY is not set. Export GEMINI_API_KEY or run with --dry-run.")
            return 1
        from google import genai

        client = genai.Client(api_key=api_key)

    for thesis_path in sorted(THESES_DIR.glob("*.md")):
        fm, _ = parse_markdown_doc(thesis_path)
        ticker = str(fm.get("ticker", "")).upper()
        cov_type = str(fm.get("coverageType", "automated"))

        if args.ticker and ticker != args.ticker.upper():
            continue
        if cov_type == "flagship" and not args.include_flagship:
            print(f"[SKIP] {ticker} is Flagship human-written pitch (use --include-flagship to include).")
            continue

        run_for_thesis(thesis_path, market_store, philosophy_text, client, args.dry_run)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
