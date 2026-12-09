import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");
const THESES_DIR = path.join(CONTENT_DIR, "theses");
const RESOURCES_DIR = path.join(CONTENT_DIR, "resources");

export type CoverageType = "flagship" | "automated";

export interface AuditLogEntry {
  date: string;
  decision: string;
  note: string;
  author: string;
}

export interface ThesisFrontmatter {
  ticker: string;
  company: string;
  sector: string;
  supplyChainTier?: string;
  coverageType: CoverageType;
  rating: string;
  instrument?: string;
  horizon?: string;
  conviction: string;
  entryPrice: number;
  entryDate: string;
  baseTarget: number;
  bullTarget: number;
  bearTarget: number;
  bullCaseSummary: string;
  baseCaseSummary: string;
  bearCaseSummary: string;
  lastAuditDate: string;
  status: string;
  summary: string;
  keyRisks: string[];
  killSwitches: string[];
  auditLog: AuditLogEntry[];
}

export interface ThesisDocument {
  slug: string;
  frontmatter: ThesisFrontmatter;
  content: string;
}

export interface PageDocument {
  title: string;
  subtitle?: string;
  updatedAt?: string;
  meta: Record<string, unknown>;
  content: string;
}

export interface ResourceHighlight {
  label: string;
  value: string;
}

export interface ResourceDocument {
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  date: string;
  horizon?: string;
  coauthors?: string;
  tools: string[];
  summary: string;
  highlights: ResourceHighlight[];
  content: string;
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string") {
    return value;
  }
  return "";
}

function normalizeAuditLog(entries: unknown): AuditLogEntry[] {
  if (!Array.isArray(entries)) return [];
  return entries.map((item) => {
    const record = (item ?? {}) as Record<string, unknown>;
    return {
      date: normalizeDate(record.date),
      decision: String(record.decision ?? "Thesis Maintained"),
      note: String(record.note ?? ""),
      author: String(record.author ?? "CIO Agent"),
    };
  });
}

export function getPageDocument(filename: string): PageDocument {
  const fullPath = path.join(CONTENT_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  return {
    title: String(data.title ?? filename),
    subtitle: data.subtitle ? String(data.subtitle) : undefined,
    updatedAt: data.updatedAt ? normalizeDate(data.updatedAt) : undefined,
    meta: data,
    content,
  };
}

export function getAllTheses(): ThesisDocument[] {
  if (!fs.existsSync(THESES_DIR)) return [];
  const files = fs
    .readdirSync(THESES_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort();

  const docs = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(THESES_DIR, file), "utf8");
    const { data, content } = matter(raw);

    const frontmatter: ThesisFrontmatter = {
      ticker: String(data.ticker ?? slug.toUpperCase()),
      company: String(data.company ?? slug),
      sector: String(data.sector ?? "Equities"),
      supplyChainTier: data.supplyChainTier ? String(data.supplyChainTier) : undefined,
      coverageType: data.coverageType === "flagship" ? "flagship" : "automated",
      rating: String(data.rating ?? "Watchlist"),
      instrument: data.instrument ? String(data.instrument) : undefined,
      horizon: data.horizon ? String(data.horizon) : undefined,
      conviction: String(data.conviction ?? "Monitoring"),
      entryPrice: Number(data.entryPrice ?? 0),
      entryDate: normalizeDate(data.entryDate),
      baseTarget: Number(data.baseTarget ?? 0),
      bullTarget: Number(data.bullTarget ?? 0),
      bearTarget: Number(data.bearTarget ?? 0),
      bullCaseSummary: String(data.bullCaseSummary ?? ""),
      baseCaseSummary: String(data.baseCaseSummary ?? ""),
      bearCaseSummary: String(data.bearCaseSummary ?? ""),
      lastAuditDate: normalizeDate(data.lastAuditDate),
      status: String(data.status ?? "Active Coverage"),
      summary: String(data.summary ?? ""),
      keyRisks: Array.isArray(data.keyRisks) ? data.keyRisks.map(String) : [],
      killSwitches: Array.isArray(data.killSwitches) ? data.killSwitches.map(String) : [],
      auditLog: normalizeAuditLog(data.auditLog),
    };

    return {
      slug,
      frontmatter,
      content,
    };
  });

  // Sort flagship pitches first, then by ticker
  return docs.sort((a, b) => {
    if (a.frontmatter.coverageType !== b.frontmatter.coverageType) {
      return a.frontmatter.coverageType === "flagship" ? -1 : 1;
    }
    return a.frontmatter.ticker.localeCompare(b.frontmatter.ticker);
  });
}

export function getThesisBySlug(slug: string): ThesisDocument | null {
  const all = getAllTheses();
  return all.find((item) => item.slug === slug) ?? null;
}

export function getAllResources(): ResourceDocument[] {
  if (!fs.existsSync(RESOURCES_DIR)) return [];
  const files = fs
    .readdirSync(RESOURCES_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort();

  const docs = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(RESOURCES_DIR, file), "utf8");
    const { data, content } = matter(raw);

    const highlights = Array.isArray(data.highlights)
      ? data.highlights.map((item) => {
          const rec = (item ?? {}) as Record<string, unknown>;
          return {
            label: String(rec.label ?? ""),
            value: String(rec.value ?? ""),
          };
        })
      : [];

    return {
      slug,
      title: String(data.title ?? slug),
      subtitle: data.subtitle ? String(data.subtitle) : undefined,
      category: String(data.category ?? "Research Resource"),
      date: normalizeDate(data.date),
      horizon: data.horizon ? String(data.horizon) : undefined,
      coauthors: data.coauthors ? String(data.coauthors) : undefined,
      tools: Array.isArray(data.tools) ? data.tools.map(String) : [],
      summary: String(data.summary ?? ""),
      highlights,
      content,
    };
  });

  return docs.sort((a, b) => b.date.localeCompare(a.date));
}

export function getResourceBySlug(slug: string): ResourceDocument | null {
  const all = getAllResources();
  return all.find((item) => item.slug === slug) ?? null;
}
