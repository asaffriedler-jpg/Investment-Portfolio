import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import { CoverageTable } from "@/components/CoverageTable";
import { MethodologyDisclosure } from "@/components/MethodologyDisclosure";
import { getAllResources, getAllTheses, getPageDocument } from "@/lib/content";
import { formatCurrency, formatPercent } from "@/lib/format";
import {
  computePortfolioSummary,
  enrichThesis,
  getMarketData,
} from "@/lib/market";

const CORE_CAPABILITIES = [
  {
    title: "Investment Research",
    description:
      "Equity research, long/short investment theses, industry analysis, and valuation.",
  },
  {
    title: "Capital Markets & Alternative Investments",
    description:
      "Credit analysis, options strategies, capital structures, and risk management.",
  },
  {
    title: "Financial Modeling & Quantitative Analysis",
    description:
      "Financial forecasting, scenario analysis, Monte Carlo simulations, and credit modeling.",
  },
];

const SUPPLY_CHAIN_PILLARS = [
  {
    tier: "Tier 01",
    name: "Materials",
    href: "/philosophy",
    items: [
      "Copper, aluminum, and electrical steel.",
      "Critical minerals and industrial commodities.",
      "Supply constraints and multi-year infrastructure investment.",
    ],
    lens: "Track physical lead times, permitting bottlenecks, and capacity scarcity upstream.",
  },
  {
    tier: "Tier 02",
    name: "Energy",
    href: "/research/powl-powell-industries",
    items: [
      "Power generation and grid transmission.",
      "Electrical infrastructure, transformers, and switchgear.",
      "Power demand driven by AI and data-center expansion.",
    ],
    lens: "Identify engineering-to-order chokepoints with contracted backlogs and net-cash durability.",
  },
  {
    tier: "Tier 03",
    name: "Technology, Media & Telecom (TMT)",
    href: "/research/lrcx-lam-research",
    items: [
      "Semiconductor equipment and wafer intensity.",
      "Hyperscalers and AI data center operators.",
      "AI compute infrastructure and enterprise software.",
    ],
    lens: "Separate equipment bottlenecks from downstream operators exposed to CapEx-to-FCF strain.",
  },
];

const EVALUATION_STAGES = [
  {
    step: "01",
    title: "Identify Structural Opportunities",
    summary:
      "Identify industry trends, supply-demand imbalances, capital expenditure cycles, and market inefficiencies.",
  },
  {
    step: "02",
    title: "Understand the Industry",
    summary:
      "Analyze industry structure, competitive positioning, barriers to entry, competitive advantages, and secular trends.",
  },
  {
    step: "03",
    title: "Analyze Financials and Valuation",
    summary:
      "Evaluate financial statements, revenue growth, margins, free cash flow, leverage, capital structure, valuation multiples, and intrinsic value.",
  },
  {
    step: "04",
    title: "Develop Investment Scenarios",
    summary:
      "Construct bull, base, and bear cases. Define price targets, expected returns, catalysts, downside risks, and asymmetric risk-reward opportunities.",
  },
  {
    step: "05",
    title: "Monitor and Reassess",
    summary:
      "Track performance, monitor catalysts, evaluate new information, and identify specific conditions that would invalidate the original investment thesis.",
  },
];

export default function HomePage() {
  const theses = getAllTheses();
  const resources = getAllResources();
  const market = getMarketData();
  const bio = getPageDocument("bio.md");
  const links = (bio.meta.links ?? {}) as Record<string, string>;

  const enriched = theses.map((t) => enrichThesis(t, market));
  const summary = computePortfolioSummary(enriched);
  const flagship = enriched.filter(
    (item) => item.thesis.frontmatter.coverageType === "flagship"
  );

  return (
    <div className="space-y-12">
      {/* 1. Executive Introduction */}
      <section className="border-b border-zinc-300 dark:border-zinc-800 pb-8 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-3xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2.5">
            Asaf Friedler | Investment Research &amp; Capital Markets
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink dark:text-white leading-tight">
            Independent equity, credit, and capital-structure research across the
            physical economy.
          </h1>
          <p className="mt-4 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
            Finance student-athlete at Tulane University with a growing focus on asset
            management and alternative investments. I combine fundamental research,
            financial modeling, and capital markets analysis to identify investment
            opportunities across public equities, credit, and complex capital structures.
          </p>
          <p className="mt-3 text-[15px] leading-7 text-zinc-700 dark:text-zinc-300">
            My research focuses on the intersection of{" "}
            <strong className="font-semibold text-ink dark:text-white">
              Materials, Energy, and Technology
            </strong>
            , with particular interest in identifying structural market inefficiencies,
            physical bottlenecks, and asymmetric risk-reward opportunities.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 rounded bg-ink text-white dark:bg-zinc-100 dark:text-zinc-900 px-3.5 py-2 font-medium hover:opacity-90 transition-opacity"
            >
              Explore Research &amp; Coverage
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              CoreWeave Credit Model
            </Link>
            <Link
              href="/philosophy"
              className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Philosophy
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Background
            </Link>
            {links.resume && (
              <a
                href={links.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <FileText className="h-3.5 w-3.5" /> Resume
              </a>
            )}
            {links.linkedin && (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                LinkedIn <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="shrink-0">
          <img
            src="/images/asaf-friedler.png"
            alt="Asaf Friedler"
            className="h-32 w-32 sm:h-40 sm:w-40 rounded-lg object-cover object-top border border-zinc-300 dark:border-zinc-700 shadow-sm bg-white"
          />
        </div>
      </section>

      {/* 2. Three Core Capabilities */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CORE_CAPABILITIES.map((cap, idx) => (
          <div
            key={cap.title}
            className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4 sm:p-5"
          >
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Core Capability 0{idx + 1}
            </div>
            <h2 className="font-serif text-lg font-bold text-ink dark:text-white mt-1">
              {cap.title}
            </h2>
            <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 mt-1.5">
              {cap.description}
            </p>
          </div>
        ))}
      </section>

      {/* 3. Signature Investment Framework: Materials -> Energy -> TMT */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Signature Framework
            </div>
            <h2 className="font-serif text-2xl font-bold text-ink dark:text-white mt-0.5">
              The Materials → Energy → TMT Supply-Chain Lens
            </h2>
          </div>
          <Link
            href="/philosophy"
            className="text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:underline"
          >
            Full Investment Philosophy →
          </Link>
        </div>

        <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 max-w-4xl">
          Rather than analyzing technology companies in isolation, I map value creation
          and capital cycles across three interdependent layers. Identifying{" "}
          <strong className="font-semibold text-ink dark:text-white">
            upstream bottlenecks and structural supply constraints
          </strong>{" "}
          early surfaces both high-margin compounders that own physical chokepoints and
          downstream companies exposed to funding, margin, or CapEx risks before
          consensus estimates adjust.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {SUPPLY_CHAIN_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.name}
              className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-5 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <span>{pillar.tier}</span>
                  {idx < 2 && (
                    <span className="hidden md:inline-flex items-center text-zinc-400">
                      Feeds Next Tier <ArrowRight className="h-3 w-3 ml-1" />
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-xl font-bold text-ink dark:text-white mt-1.5">
                  {pillar.name}
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                  {pillar.items.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-zinc-600 dark:text-zinc-400">{pillar.lens}</span>
                <Link
                  href={pillar.href}
                  className="shrink-0 text-ink dark:text-white hover:underline"
                >
                  View →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Investment Process (5 Visual Stages) */}
      <section className="space-y-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Analytical Workflow
          </div>
          <h2 className="font-serif text-2xl font-bold text-ink dark:text-white mt-0.5">
            How I Evaluate Investment Opportunities
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {EVALUATION_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4 flex flex-col"
            >
              <div className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400">
                STAGE {stage.step}
              </div>
              <h3 className="font-serif text-base font-bold text-ink dark:text-white mt-1.5 leading-snug">
                {stage.title}
              </h3>
              <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 mt-2">
                {stage.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Track Record KPI Strip + Interactive Coverage Table + Methodology */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Active Portfolio &amp; Research Coverage
            </div>
            <h2 className="font-serif text-2xl font-bold text-ink dark:text-white mt-0.5">
              Tracked Coverage Ledger
            </h2>
          </div>
          <Link
            href="/research"
            className="text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:underline"
          >
            Full Research Index →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
          <div className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Active Positions
            </div>
            <div className="text-2xl font-mono font-bold text-ink dark:text-white mt-1">
              {summary.totalPositions}
            </div>
            <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
              {summary.flagshipCount} Flagship · {summary.automatedCount} AI-Monitored
            </div>
          </div>

          <div className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Mean P/L Since Pitch
            </div>
            <div
              className={`text-2xl font-mono font-bold mt-1 ${
                (summary.meanPnl ?? 0) >= 0
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-rose-700 dark:text-rose-400"
              }`}
            >
              {formatPercent(summary.meanPnl)}
            </div>
            <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
              Equal-Weighted Unrealized
            </div>
          </div>

          <div className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Mean Return to PT
            </div>
            <div className="text-2xl font-mono font-bold text-emerald-700 dark:text-emerald-400 mt-1">
              {formatPercent(summary.meanReturnToTarget)}
            </div>
            <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
              Underlying to Base Target
            </div>
          </div>

          <div className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Book Composition
            </div>
            <div className="text-2xl font-mono font-bold text-ink dark:text-white mt-1">
              {summary.longCount}L / {summary.shortCount}S
            </div>
            <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-1">
              Equities, Collars &amp; Put Spreads
            </div>
          </div>
        </div>

        <CoverageTable items={enriched} />

        <MethodologyDisclosure items={enriched} marketUpdatedAt={market.updatedAt} />
      </section>

      {/* 6. Active Flagship Investment Memos */}
      <section className="space-y-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Active Investment Memos
          </div>
          <h2 className="font-serif text-2xl font-bold text-ink dark:text-white mt-0.5">
            Flagship Equity &amp; Capital-Structure Pitches
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {flagship.map((item) => {
            const fm = item.thesis.frontmatter;
            const pnlPos = (item.sinceEntryPct ?? 0) >= 0;
            return (
              <Link
                key={item.thesis.slug}
                href={`/research/${item.thesis.slug}`}
                className="group rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-5 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span
                      className={`px-2 py-0.5 rounded border uppercase tracking-wider text-[10px] ${
                        item.isShort
                          ? "bg-rose-50 text-rose-900 border-rose-300 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-800"
                          : "bg-emerald-50 text-emerald-900 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800"
                      }`}
                    >
                      {fm.rating}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">
                      Active Pitch · {fm.entryDate}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-ink dark:text-white mt-3 group-hover:underline">
                    {fm.ticker} — {fm.company}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed">
                    {fm.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-3 gap-2 text-xs font-mono tabular-nums">
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">
                      Pitch / Current
                    </span>
                    <span className="font-semibold text-ink dark:text-white">
                      {formatCurrency(fm.entryPrice)} / {formatCurrency(item.currentPrice)}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">
                      Underlying P/L
                    </span>
                    <span
                      className={`font-semibold ${
                        pnlPos
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-700 dark:text-rose-400"
                      }`}
                    >
                      {formatPercent(item.sinceEntryPct)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-zinc-500 block text-[10px] uppercase">
                      Base PT
                    </span>
                    <span className="font-semibold text-ink dark:text-white">
                      {formatCurrency(fm.baseTarget)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. Quantitative Modeling Showcase (Distinct from Active Portfolio Pitches) */}
      {resources.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Quantitative Modeling Showcase (Non-Position Work Sample)
              </div>
              <h2 className="font-serif text-2xl font-bold text-ink dark:text-white mt-0.5">
                Financial Modeling, Credit &amp; Monte Carlo Projects
              </h2>
            </div>
            <Link
              href="/resources"
              className="text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:underline"
            >
              View Modeling Projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {resources.map((res) => (
              <Link
                key={res.slug}
                href={`/resources/${res.slug}`}
                className="group rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-5 sm:p-6 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-900 border border-sky-200 dark:bg-sky-950/50 dark:text-sky-200 dark:border-sky-800 uppercase tracking-wider text-[10px]">
                    {res.category}
                  </span>
                  <span className="text-zinc-500 dark:text-zinc-400">
                    Cutoff: {res.date} · {res.horizon}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-ink dark:text-white mt-2.5 group-hover:underline">
                  {res.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed max-w-4xl">
                  {res.summary}
                </p>

                {res.highlights.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
                    {res.highlights.map((h) => (
                      <div key={h.label}>
                        <span className="text-[10px] uppercase text-zinc-500 dark:text-zinc-400 block">
                          {h.label}
                        </span>
                        <span className="font-semibold text-ink dark:text-white">
                          {h.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
