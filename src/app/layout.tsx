import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { Masthead } from "@/components/Masthead";
import { getPageDocument } from "@/lib/content";
import { getMarketData } from "@/lib/market";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Asaf Friedler - Personal Investment Portfolio",
  description:
    "Asaf Friedler's personal investment portfolio, fundamental equity research memos, and audited capital-structure coverage.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const market = getMarketData();
  const bio = getPageDocument("bio.md");
  const links = (bio.meta.links ?? {}) as Record<string, string>;
  const linkedinUrl = links.linkedin || undefined;
  const resumeUrl = links.resume || undefined;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-paper text-ink dark:bg-terminal dark:text-zinc-100">
        <Masthead
          marketUpdatedAt={market.updatedAt}
          linkedinUrl={linkedinUrl}
          resumeUrl={resumeUrl}
        />

        <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-8 sm:py-10">
          {children}
        </main>

        <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 text-xs font-mono text-zinc-500 dark:text-zinc-400">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
            <span>
              Asaf Friedler — Personal Investment Portfolio
            </span>
            <span>
              For informational and analytical showcase purposes only. Not investment advice.
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
