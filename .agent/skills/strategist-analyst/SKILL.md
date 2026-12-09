---
name: strategist-analyst
description: >-
  Synthesize a Research Agent brief (/data/research_notes/<TICKER>.json) and live
  market multiples (/data/market_data.json) into DCF assumptions, Bull/Base/Bear targets,
  and a proposed memo update for CIO review.
---

# Strategist Analyst Workflow

Use this skill after `research-analyst` produces `/data/research_notes/<TICKER>.json`.

## Steps
1. Read `.agent/agents/strategist-analyst.md`.
2. Read `/data/research_notes/<TICKER>.json`, `/data/market_data.json`, and the existing `/content/theses/` file for the ticker.
3. Evaluate whether unit economics, normalized EBIT margin, revenue CAGR, or balance sheet durability changed relative to existing Base/Bull/Bear assumptions.
4. Calculate updated implied upside/downside and skew ratio (`bullUpside / abs(bearDownside)`) against the live market price.
5. Output a structured Markdown valuation proposal for `cio-orchestrator` without editing `/content/theses/*.md` directly.
