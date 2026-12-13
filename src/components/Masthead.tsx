import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/research", label: "Research & Coverage" },
  { href: "/resources", label: "Modeling Showcase" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/about", label: "Background" },
];

export function Masthead({
  marketUpdatedAt,
  linkedinUrl,
  resumeUrl,
}: {
  marketUpdatedAt?: string;
  linkedinUrl?: string;
  resumeUrl?: string;
}) {
  const formattedStamp = marketUpdatedAt
    ? new Date(marketUpdatedAt).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZoneName: "short",
      })
    : "Snapshot";

  return (
    <header className="border-b border-zinc-300 dark:border-zinc-800 bg-paper/95 dark:bg-terminal/95 backdrop-blur sticky top-0 z-30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-zinc-200/80 dark:border-zinc-800/80">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/images/asaf-friedler.png"
              alt="Asaf Friedler"
              className="h-9 w-9 rounded-full object-cover object-top border border-zinc-300 dark:border-zinc-700 shrink-0"
            />
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-ink dark:text-white group-hover:underline">
                Asaf Friedler
              </span>
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Personal Investment Portfolio
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              MKT DATA: {formattedStamp}
            </span>
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded bg-ink text-white dark:bg-zinc-100 dark:text-zinc-900 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                Resume <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded border border-zinc-300 dark:border-zinc-700 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                LinkedIn <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <ThemeToggle />
          </div>
        </div>

        <nav className="flex items-center gap-5 sm:gap-7 py-2.5 text-xs font-mono uppercase tracking-wider overflow-x-auto">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-zinc-700 dark:text-zinc-300 hover:text-ink dark:hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
