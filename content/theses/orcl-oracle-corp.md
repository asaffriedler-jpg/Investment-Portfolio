---
ticker: "ORCL"
company: "Oracle Corporation"
sector: "Enterprise Cloud & AI Data Center Infrastructure"
supplyChainTier: "Tier 3 — Downstream TMT CapEx & Credit Fragility"
coverageType: "flagship"
rating: "Short (Put BWB ± 5Y CDS)"
instrument: "6M Bear Put Broken-Wing Butterfly ($100/$80/$70) | Inst. Alt: + 5Y CDS"
horizon: "6–12 Months"
conviction: "High"
entryPrice: 99.28
entryDate: "2026-12-10"
baseTarget: 78.00
bullTarget: 115.00
bearTarget: 72.00
bullCaseSummary: "Short Risk Case ($115.00 / +15.8% equity rally): Q2 FY27 (Dec 14) beats expectations and management trims FY27 CapEx without hurting OCI growth—equity risk strictly capped at the small Butterfly debit."
baseCaseSummary: "Base Case ($78.00 / -21.4% equity decline; CDS 450–525 bps): $90B–$95B FY27 CapEx and negative FCF through 2H FY28 pressure BBB- / Baa2 ratings, driving $18/sh gross Butterfly payoff and wider credit spreads."
bearCaseSummary: "Fallen-Angel Cliff ($72.00 / -27.5% equity decline; CDS 600+ bps): Downgrade to BB+ (junk) triggers forced IG bond-fund liquidation across $125B+ debt; Butterfly holds a +$10/sh floor below $70 while 5Y CDS captures convex credit gains."
lastAuditDate: "2026-12-29"
status: "Under Review — Post-Q2 Rally"
summary: "Debt-funded AI infrastructure buildout ($125.3B debt, $90B–$95B FY27E CapEx, negative FCF until 2H FY28) leaves credit one notch above junk (BBB-) with 5Y CDS at 384.87 bps—hedged via a defined-risk $100/$80/$70 Bear Put Butterfly."
keyRisks:
  - "Optically low forward P/E (~8.8x–11.2x): After falling ~45%–50% YTD to ~$99.28, a Dec 14 headline EPS beat could spark a sharp relief bounce—bounded above $100 by the Butterfly debit."
  - "CapEx deceleration pivot: Management materially cuts FY27–FY28 CapEx guidance without impairing contracted OCI revenue, pulling positive FCF forward."
  - "Rating agency patience: S&P (BBB- Stable) and Fitch (BBB Stable) hold investment-grade ratings through the FY27–FY28 CapEx trough."
killSwitches:
  - "Free cash flow inflects sustainably positive meaningfully ahead of the guided 2H FY2028 timeline."
  - "Moody's revises its Baa2 Negative Outlook back to Stable alongside shrinking net debt."
  - "Oracle 5-year CDS tightens sustainably below 225 bps as OCI gross margins expand without incremental debt."
optionPayoff:
  strategyType: "put_bwb"
  strategyLabel: "Bear Put BWB (+$100P / -2x $80P / +$70P)"
  comparisonLabel: "Naked Short Equity ($99.28 Entry)"
  entryPrice: 99.28
  upperPutStrike: 100.00
  middlePutStrike: 80.00
  lowerPutStrike: 70.00
  estimatedDebit: 2.00
  bearPrice: 72.00
  basePrice: 78.00
  bullPrice: 115.00
auditLog:
  - date: "2026-12-29"
    decision: "Review Flagged (Post-Q2 FY27 Rally)"
    note: "Q2 FY27 (Dec 14) posted $22.09B rev (+38% YoY) & $2.04 adj. EPS alongside $31B quarterly CapEx and -$24.4B FCF ($638B RPO). 5Y CDS crossed >420 bps mid-month before easing to ~355–356.5 bps. Stock rallied above the $115 Bull Risk threshold ($115.82 on Dec 29), while the $100/$80/$70 Put Butterfly strictly capped equity loss at the small upfront debit. Pending manual thesis review."
    author: "Asaf Friedler"
  - date: "2026-12-10"
    decision: "Position Initiated"
    note: "Initiated Flagship SHORT coverage at $99.28 via 6M Bear Put Broken-Wing Butterfly (+$100P / -2x $80P / +$70P), with optional 5Y CDS institutional overlay targeting BBB- fallen-angel credit repricing."
    author: "Asaf Friedler"
---

## Investment Thesis

Oracle Corporation (`ORCL`) sits on the capital-intensive downstream end of the **Materials → Energy → TMT** AI buildout. To fulfill **$664 billion** of Remaining Performance Obligations (RPO)—heavily concentrated in hyper-growth AI tenants such as OpenAI—Oracle has transformed a once cash-generative software balance sheet into a **$125.3 billion** debt-funded infrastructure vehicle running **$90B–$95B in FY27E CapEx** and **negative free cash flow until at least 2H FY2028**.

While equity investors debate whether Oracle's `~8.8x–11.2x` forward P/E makes shares "cheap" after falling 45%–50% YTD, the credit market is signaling severe balance-sheet strain. **Oracle's 5-year CDS spread surged to a record `384.87 bps` in early December 2026**—nearly double its ~200 bps 2008 financial crisis peak. With S&P rating Oracle at **`BBB-`** (the final notch of investment grade) and Moody's carrying a **Negative Outlook**, any operational slip or tenant delay risks triggering a **"Fallen Angel" downgrade to junk (`BB+`)**, forcing investment-grade-only bond funds to sell mechanically.

## Industry Overview & Supply-Chain Context

Downstream cloud infrastructure builders face a sharp duration mismatch: data center leases and debt service require fixed cash outflows today, while multi-year AI compute revenue depends on upstream Tier 1/Tier 2 power delivery and tenant solvency. Compared with upstream net-cash bottleneck suppliers (`POWL`), Oracle bears both execution risk and rising credit spreads.

### Six-Month Credit & CDS Repricing (June – December 2026)

| Period | Oracle 5-Year CDS Spread | Key Credit / Fundamental Driver |
| :--- | :---: | :--- |
| **Mid-2025 Baseline** | `~35 – 45 bps` | Legacy database software cash-cow profile |
| **2008 GFC Peak (Ref.)** | `~200 bps` | Prior historical stress ceiling for Oracle credit |
| **July 2026** | Widening sharply | **S&P downgrades Oracle to `BBB-`** (1 notch above junk) on >4x leverage & negative FOCF |
| **August 8, 2026** | **`~215 bps`** | Surpasses 2008 GFC peak; bond market reprices AI debt accumulation |
| **October 2026** | **`>288 bps`** | Post-Q1 FY27 print (`$28.5B` quarterly CapEx > `$19.3B` revenue; `-$5.4B` FCF) |
| **November 2026** | **`350 – 370+ bps`** | Late-2026 Investor Day confirms positive FCF won't resume until **2H FY2028** |
| **Early December 2026** | **`384.87 bps`** *(~388 intraday)* | Record wide prior to Q2 print; credit market pricing Oracle like a sub-IG borrower |
| **Mid-to-Late Dec 2026** | **`420+ bps` → `~356 bps`** | Spiked >420 bps around Q2 FY27 (`-$24.4B` FCF, `$31B` CapEx) before easing to ~355–356.5 bps by Dec 24 |

## Financial Analysis & Credit Profile

| Financial Metric (Q1 FY27 / Latest) | Reported / Guided | Thesis Implication |
| :--- | :---: | :--- |
| **Total Revenue (Q1 FY27)** | **$19.3B** (+30% YoY) | OCI IaaS +121% to `$7.4B`; Cloud SaaS +10% to `$4.2B` |
| **RPO / Contracted Backlog** | **$664.0B** (`+$209B` YoY) | Relies on upfront buildout & concentrated AI tenants |
| **Operating Cash Flow (Q1 FY27)** | **$23.1B** (+184% YoY) | Heavily front-loaded by customer capacity prepayments |
| **Q1 FY27 CapEx** | **$28.5B** (`~$18B` net cash) | Gross CapEx exceeded entire quarterly revenue (`$19.3B`) |
| **Free Cash Flow (Q1 FY27)** | **-\$5.4B** (`-$5B+`/qtr) | Negative FCF expected until **2H FY2028** |
| **FY27E Annualized CapEx Guide** | **$90.0B – $95.0B** | Peak CapEx sustained across both FY27 and FY28 |
| **Total Debt / Equity Raise** | **$125.3B Debt** + `$20B` ATM done | Completed `$20B` ATM dilution; capped FY27–30 raises at `$20B` |

| Rating Agency | Current Rating | Outlook | Key Watchpoint |
| :--- | :---: | :---: | :--- |
| **S&P Global** | **`BBB-`** *(Lowest IG Notch)* | Stable *(post-$20B raise cap)* | Negative FOCF, >4x leverage, heavy data center lease commitments |
| **Moody's** | **`Baa2`** | **Negative** | Execution risk & concentration in cash-burning AI counterparties |
| **Fitch** | **`BBB`** | Stable | CapEx super-cycle & negative pre-dividend FCF through FY28 |

## Valuation Methodology

Rather than relying on headline forward P/E (`~8.8x–11.2x`), which ignores negative free cash flow and `$125.3B` in gross borrowings, our **$78.00 Base-Case Target** and **$72.00 Bear-Case Fallen-Angel Target** reflect credit-adjusted equity de-rating if negative FCF and `BBB-` / `Baa2` downgrade pressure persist.

## Bull, Base & Bear Scenarios

| Scenario | Equity Target | Equity Move (vs `$99.28`) | Butterfly Gross Payout (per 100 sh) | Institutional 5Y CDS Regime |
| :--- | :---: | :---: | :---: | :--- |
| **Bull (Short Risk)** | `$115.00+` | `+15.8%+` | **`$0`** *(loss capped at upfront debit)* | Tightens `< 250 bps` *(hedge via `$115C`)* |
| **Base (Credit Strain)** | `$78.00` | **`-21.4%`** | **`$1,800` gross** *(peak `$2,000` at `$80`)* | **`450 – 525 bps`** |
| **Bear (Fallen Angel)** | `$72.00` | **`-27.5%`** | **`$1,200` gross** *(floored at **`$1,000`** `≤ $70`)* | **`600+ bps` (Forced IG Selling)** |

## Catalysts

1. **Q2 FY27 Earnings (Reported Dec 14, 2026) — Post-Print Diligence:** Oracle beat revenue (`$22.09B`, +38% YoY; OCI IaaS +146% to `$10.0B`) and non-GAAP EPS (`$2.04` vs. `$1.89` est.) while booking `$42B` in new cloud deals (`$638B` total RPO, down sequentially from `$664B` due to regulatory removals). However, **Q2 CapEx surged to `$31B` (`-$24.4B` FCF)** with FY27E CapEx reaffirmed at `$90B–$95B`. Because shares rallied above `$115`, the defined-risk Put Butterfly protected capital vs. a naked short; monitoring whether 2H FY27 FCF normalizes as guided (`-$5B`).
2. **Rating Agency Reviews:** Moody's `Baa2 Negative` outlook resolution or S&P scrutiny if external capital needs breach the `$20B` FY27–30 guardrail.
3. **Tenant & Power Delivery Slippage:** Any AI tenant funding slowdown or Tier 1/Tier 2 power delay creating a duration mismatch between fixed debt/lease payments and delayed OCI cash collections.

## Position Sizing & Portfolio Implications

Because `ORCL` already trades at ~9x–11x forward earnings, naked short equity carries sharp relief-rally risk into December 14 earnings. Executing via the **6M `$100 / $80 / $70` Bear Put Broken-Wing Butterfly** (shown in the interactive payoff chart above) caps equity risk strictly at the net debit while pairing naturally as a portfolio hedge alongside long Tier 2/3 infrastructure names (`POWL`, `LRCX`). Institutional credit desks can additionally express the `BBB-` → `BB+` forced-selling cliff via **5Y Senior Unsecured CDS (`384.87 bps`)**.
