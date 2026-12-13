import Link from "next/link";
import { ArrowUpRight, ExternalLink, FileText, Mail } from "lucide-react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { getAllResources, getPageDocument } from "@/lib/content";

export default function AboutPage() {
  const doc = getPageDocument("bio.md");
  const resources = getAllResources();
  const links = (doc.meta.links ?? {}) as Record<string, string>;
  const toolkit = Array.isArray(doc.meta.toolkit)
    ? doc.meta.toolkit.map(String)
    : [];

  return (
    <div className="max-w-4xl space-y-8">
      <header className="border-b border-zinc-300 dark:border-zinc-800 pb-6 flex flex-col sm:flex-row sm:items-start gap-6">
        <img
          src="/images/asaf-friedler.png"
          alt="Asaf Friedler"
          className="h-28 w-28 sm:h-32 sm:w-32 rounded-lg object-cover object-top border border-zinc-300 dark:border-zinc-700 shadow-sm bg-white shrink-0"
        />
        <div className="flex-1">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
            Analyst Dossier &amp; Analytical Toolkit
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink dark:text-white">
            Asaf Friedler
          </h1>
          {doc.subtitle && (
            <p className="mt-2 text-base text-zinc-700 dark:text-zinc-300">
              {doc.subtitle}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-mono">
            {links.linkedin && (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-ink text-white dark:bg-zinc-100 dark:text-zinc-900 px-3 py-1.5 hover:opacity-90 transition-opacity"
              >
                LinkedIn <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {links.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                GitHub <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {links.resume && (
              <a
                href={links.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <FileText className="h-3 w-3" /> Resume / CV (PDF)
              </a>
            )}
            {links.email && (
              <a
                href={links.email}
                className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <Mail className="h-3 w-3" /> afriedler@tulane.edu
              </a>
            )}
          </div>
        </div>
      </header>

      {toolkit.length > 0 && (
        <section className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-3">
            Core Analytical &amp; Technical Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {toolkit.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded text-xs font-mono bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      <article>
        <MarkdownRenderer content={doc.content} />
      </article>

      {resources.length > 0 && (
        <section className="pt-4 border-t border-zinc-300 dark:border-zinc-800 space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Selected Quantitative &amp; Credit Modeling Work Samples
          </div>
          <div className="grid grid-cols-1 gap-3">
            {resources.map((res) => (
              <Link
                key={res.slug}
                href={`/resources/${res.slug}`}
                className="group rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4 hover:border-zinc-900 dark:hover:border-zinc-400 transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {res.category} · {res.date}
                  </div>
                  <div className="font-serif text-lg font-bold text-ink dark:text-white group-hover:underline mt-0.5">
                    {res.title}
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1">
                    {res.summary}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-ink dark:group-hover:text-white shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {links.resume && (
        <section className="pt-4 border-t border-zinc-300 dark:border-zinc-800 space-y-3">
          <details className="rounded border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-slatepanel p-4">
            <summary className="cursor-pointer flex flex-wrap items-center justify-between gap-3 text-xs font-mono uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              <span>Supplemental Reference: Formal Curriculum Vitae (PDF)</span>
              <span className="inline-flex items-center gap-3">
                <a
                  href={links.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  Open Full PDF
                </a>
                <a
                  href={links.resume}
                  download="Asaf_Friedler_Resume.pdf"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" /> Download
                </a>
              </span>
            </summary>
            <div className="mt-4 rounded border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-white">
              <iframe
                src={links.resume}
                title="Asaf Friedler Resume PDF"
                className="w-full h-[640px] sm:h-[780px]"
              />
            </div>
          </details>
        </section>
      )}
    </div>
  );
}
