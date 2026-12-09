---
name: idea-scout
description: >-
  Screen for brand-new Long and Short/Put-Spread investment ideas aligned with
  /content/investment_philosophy.md, run deep primary search (earnings, consensus,
  catalysts, news, balance sheet), and stage draft memos in /data/draft_pitches/
  for human verification before publishing.
---

# Idea Scout Workflow (Discovery -> Deep Search -> Human Gate)

Use this skill when the user asks to generate new Long or Short/Hedge investment ideas aligned with their philosophy.

## Hard Safeguard
- NEVER write directly to `/content/theses/*.md`. Always stage new candidate memos inside `/data/draft_pitches/<TICKER>.md` and present the thesis, numbers, and sources to the human CIO for verification first.

## Steps
1. **Load Philosophy:** Read `/content/investment_philosophy.md` and `/content/theses/*.md` (to avoid duplicating existing holdings).
   - **Long Lens:** Physical bottlenecks (Materials -> Energy -> TMT), expanding backlog/margins, fortress balance sheet (net cash or low leverage), reasonable valuation, equity or collar execution.
   - **Short / Put-Spread Lens:** CapEx-to-FCF mismatch, heavy debt / high-coupon issuances, margin compression, consensus crowding; execute via short equity, **put spreads**, or CDS.
2. **Screen Candidates:** Identify 1–3 candidates per requested direction matching the supply-chain and balance-sheet criteria.
3. **Deep Search (`research-analyst` mindset):** Gather latest 10-K/10-Q/8-K filings, revenue/margin/EPS actuals vs consensus expectations, backlog/CapEx/debt/cash figures, current share price, valuation multiples, and 6–12M catalysts + news.
4. **Develop Thesis & Capital Structure (`strategist-analyst` mindset):**
   - Articulate the variant perception vs consensus.
   - Build Bear / Base / Bull scenarios with explicit price targets, upside/downside skew, and recommended execution instrument (e.g., equity, collar, short equity, or bear put spread).
   - Define falsifiable Kill-Switches.
5. **Stage & Hand Off:** Write the complete draft memo to `/data/draft_pitches/<TICKER>.md` and present a concise verification summary with exact sources in chat. Publish to `/content/theses/` only after the user explicitly approves.
