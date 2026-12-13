import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { getAllResources, getResourceBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getAllResources().map((doc) => ({ slug: doc.slug }));
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/resources"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 hover:text-ink dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Additional Resources
        </Link>
      </div>

      <header className="border-b border-zinc-300 dark:border-zinc-800 pb-6">
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <span className="px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700">
            {resource.category}
          </span>
          {resource.horizon && (
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
              Horizon: {resource.horizon}
            </span>
          )}
          <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
            Cutoff: {resource.date}
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink dark:text-white">
          {resource.title}
        </h1>
        {resource.subtitle && (
          <p className="mt-2 text-base text-zinc-700 dark:text-zinc-300">
            {resource.subtitle}
          </p>
        )}
        {resource.coauthors && (
          <p className="mt-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            Authors: {resource.coauthors}
          </p>
        )}

        {resource.tools.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {resource.tools.map((tool) => (
              <span
                key={tool}
                className="px-2.5 py-1 rounded text-[11px] font-mono bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800"
              >
                {tool}
              </span>
            ))}
          </div>
        )}
      </header>

      {resource.highlights.length > 0 && (
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
          {resource.highlights.map((h) => (
            <div
              key={h.label}
              className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {h.label}
              </div>
              <div className="text-lg font-mono font-bold text-ink dark:text-white mt-1">
                {h.value}
              </div>
            </div>
          ))}
        </section>
      )}

      <div className="rounded border border-sky-300 dark:border-sky-900 bg-sky-50/50 dark:bg-sky-950/20 p-4 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
        <strong className="font-mono uppercase tracking-wider block mb-1">
          Analytical Scope &amp; Model Limitations
        </strong>
        This showcase combines a 5-year deterministic financial forecast (revenue,
        operating expenses, debt service, and cash flow), sensitivity matrices, and a
        50,000-path Monte Carlo simulation. Monte Carlo breach frequencies measure
        conditional stress under the stated assumptions—not predictive certainty or
        formal probabilities of default—and are strictly separate from active portfolio
        positions.
      </div>

      <article className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-5 sm:p-8">
        <MarkdownRenderer content={resource.content} />
      </article>
    </div>
  );
}
