# Workspace Agent Governance

This repository hosts an institutional personal equity research portal governed by a strict 3-tier multi-agent separation of duties inside `.agent/`.

## Core Architectural Rules
1. **Deterministic Data Separation:** Never invent, estimate, or overwrite live prices, market cap, P/E, EV/EBITDA, or 1Y price history in `/data/market_data.json`. Only `scripts/update_prices.py` (`yfinance`) writes `/data/market_data.json`.
2. **Philosophy as Live Constitution:** Every valuation revision or rating decision MUST be evaluated against `/content/investment_philosophy.md`.
3. **3-Role Hierarchy:**
   - `research-analyst` (`.agent/agents/research-analyst.md`): Writes factual JSON briefs to `/data/research_notes/<TICKER>.json`. Never modifies `/content/theses/*.md`.
   - `strategist-analyst` (`.agent/agents/strategist-analyst.md`): Synthesizes `/data/research_notes/<TICKER>.json` + `/data/market_data.json` into a proposed valuation/memo update.
   - `cio-orchestrator` (`.agent/agents/cio-orchestrator.md`): Gates changes against `/content/investment_philosophy.md`, blocks noise-driven flip-flops, and appends every review to the thesis `auditLog`.
4. **Flagship Pitch Protection:** Files with `coverageType: "flagship"` in `/content/theses/*.md` represent human-authored flagship memos. Automated cycles may append factual audit observations only if explicitly enabled, and must never overwrite human prose without CIO approval.
