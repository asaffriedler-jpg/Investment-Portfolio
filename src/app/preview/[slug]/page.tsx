import { notFound } from "next/navigation";
import { StockMemoView } from "@/components/StockMemoView";
import { getAllDrafts, getDraftBySlug } from "@/lib/content";
import { enrichThesis, getMarketData } from "@/lib/market";

export function generateStaticParams() {
  return getAllDrafts().map((doc) => ({ slug: doc.slug }));
}

export default async function DraftPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const draft = getDraftBySlug(slug);
  if (!draft) {
    notFound();
  }

  const market = getMarketData();
  const enriched = enrichThesis(draft, market);

  return <StockMemoView enriched={enriched} isDraft />;
}
