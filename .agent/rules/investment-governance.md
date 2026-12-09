---
description: Strict separation of deterministic market data, factual research briefs, valuation modeling, and CIO thesis gating.
---

# Investment Governance & Multi-Agent Rules

1. **Zero Hallucinated Financials:** All market prices, market cap, and trailing/forward multiples must come strictly from `/data/market_data.json` or verified SEC EDGAR filings. If a metric is missing, report it as missing (`null`) rather than guessing.
2. **Role Boundaries:**
   - `research-analyst` may ONLY write to `/data/research_notes/<TICKER>.json`. It is strictly forbidden from editing `/content/theses/*.md`.
   - `strategist-analyst` may ONLY propose structured valuation updates and draft memo revisions; it cannot commit changes to `/content/theses/*.md` without `cio-orchestrator` approval.
   - `cio-orchestrator` is the sole authority allowed to mutate `/content/theses/*.md` frontmatter (`baseTarget`, `bullTarget`, `bearTarget`, `rating`, `conviction`, `lastAuditDate`, `status`, `auditLog`).
3. **Anti-Flip-Flop Discipline (Signal Over Noise):** Short-term stock price movements without fundamental evidence must NEVER trigger a rating or price target revision. Require a verified material change in contracted backlog, operating margins, balance sheet leverage / refinancing risk, CapEx-to-FCF conversion, or supply-chain lead times (Materials → Energy → TMT) per `/content/investment_philosophy.md`, or a triggered kill-switch.
4. **Audit Log Completeness:** Every review cycle must append a chronological entry (`date`, `decision`, `note`, `author`) to `auditLog` and update `lastAuditDate`.
