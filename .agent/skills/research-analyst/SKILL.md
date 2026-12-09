---
name: research-analyst
description: >-
  Gather factual SEC EDGAR filings (10-K/10-Q), earnings commentary, margin shifts,
  guidance updates, and sector catalysts for a tracked ticker into /data/research_notes/.
---

# Research Analyst Workflow

Use this skill when gathering updated primary research for a covered equity ticker without modifying any thesis files.

## Steps
1. Read `.agent/agents/research-analyst.md` and `/content/theses/` to identify the target ticker and its tracked KPIs / kill-switches.
2. Use `browser` (or SEC EDGAR / financial news web queries) to check latest 10-K, 10-Q, 8-K, and earnings releases for the ticker.
3. Extract strictly factual bullets covering:
   - Filing period and primary sources
   - Revenue, gross margin, operating margin (in bps), FCF, and balance sheet shifts
   - Guidance revisions and sector catalysts
4. Write the validated JSON brief to `/data/research_notes/<TICKER>.json`.
5. Never modify `/content/theses/*.md` or `/data/market_data.json`.
