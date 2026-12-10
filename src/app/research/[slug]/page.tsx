import { notFound } from "next/navigation";
import { StockMemoView } from "@/components/StockMemoView";
import { getAllTheses, getThesisBySlug } from "@/lib/content";
import { enrichThesis, getMarketData } from "@/lib/market";

export function generateStaticParams() {
  return getAllTheses().map((doc) => ({ slug: doc.slug }));
}

export default async function StockMemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const thesis = getThesisBySlug(slug);
  if (!thesis) {
    notFound();
  }

  const market = getMarketData();
  const enriched = enrichThesis(thesis, market);

  return <StockMemoView enriched={enriched} />;
}
