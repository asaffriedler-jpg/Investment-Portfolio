import { ShieldCheck } from "lucide-react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { getPageDocument } from "@/lib/content";

export default function PhilosophyPage() {
  const doc = getPageDocument("investment_philosophy.md");

  return (
    <div className="max-w-4xl space-y-8">
      <header className="border-b border-zinc-300 dark:border-zinc-800 pb-6">
        <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
          Capital Allocation Charter &amp; Agent Governance Spec
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink dark:text-white">
          {doc.title}
        </h1>
        {doc.subtitle && (
          <p className="mt-2 text-base text-zinc-700 dark:text-zinc-300">
            {doc.subtitle}
          </p>
        )}
      </header>

      <div className="rounded border border-emerald-300 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/20 p-4 flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
          <strong className="font-mono uppercase tracking-wider block mb-0.5">
            Live Multi-Agent Governance Rulebook
          </strong>
          This document is not static marketing copy. Both the local Antigravity CIO
          Orchestrator (<code>.agent/agents/cio-orchestrator.md</code>) and the automated
          Gemini pipeline (<code>scripts/run_research_cycle.py</code>) load{" "}
          <code>/content/investment_philosophy.md</code> verbatim as their gating
          constitution to reject thesis drift driven by short-term price noise.
        </div>
      </div>

      <article>
        <MarkdownRenderer content={doc.content} />
      </article>
    </div>
  );
}
