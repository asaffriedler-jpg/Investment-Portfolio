# Vanguard Ledger — Institutional Equity Research & Portfolio Portal

A zero-cost, Git-backed equity research publication built with **Next.js (App Router)**, **Tailwind CSS**, deterministic **`yfinance` market data**, and a **3-tier AI research & CIO gating pipeline** powered by Google AI Studio (`gemini-2.5-flash`) and Antigravity `.agent/` workflows.

---

## Architecture Overview

| Layer | Purpose | Cost |
| :--- | :--- | :--- |
| **Next.js + Tailwind (`src/`)** | Institutional publication UI (Paper Light / Terminal Dark, sortable coverage table, Bull/Base/Bear matrix, chronological Thesis Audit Log) | \$0 (Vercel Hobby) |
| **Markdown CMS (`content/`)** | Human-edited `bio.md`, `investment_philosophy.md`, and `content/theses/*.md` with YAML frontmatter | \$0 (GitHub Repo) |
| **Deterministic Data (`scripts/update_prices.py`)** | Fetches live prices, Market Cap, P/E, EV/EBITDA, and 1Y history via `yfinance` every 15m during market hours | \$0 (0 LLM tokens) |
| **Post-Market AI Pipeline (`scripts/run_research_cycle.py`)** | Runs `research-analyst` -> `strategist-analyst` -> `cio-orchestrator` using SEC EDGAR + `investment_philosophy.md` | \$0 (Gemini Free Tier) |

---

## Local Quickstart

### 1. Run the Website
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

### 2. Run Deterministic Market Data Refresh
```bash
python3 -m pip install -r scripts/requirements.txt
python3 scripts/update_prices.py
```

### 3. Run the 3-Tier AI Research Pipeline
```bash
# Dry-run validation (no API key required)
python3 scripts/run_research_cycle.py --dry-run

# Live run against Google AI Studio Gemini API
export GEMINI_API_KEY="your-google-ai-studio-key"
export SEC_USER_AGENT="YourNameResearch/1.0 (you@yourdomain.com)"
python3 scripts/run_research_cycle.py
```

---

## Deploying to GitHub + Vercel
1. Push this directory to a GitHub repository.
2. Connect the repository to **Vercel** (zero-config Next.js App Router).
3. In GitHub **Settings -> Secrets and variables -> Actions**:
   - Add secret `GEMINI_API_KEY` (from Google AI Studio).
   - Optionally add repository variable `SEC_USER_AGENT` with your contact email per SEC EDGAR guidelines.
4. Enable GitHub Actions write permissions (**Settings -> Actions -> General -> Workflow permissions -> Read and write permissions**).
