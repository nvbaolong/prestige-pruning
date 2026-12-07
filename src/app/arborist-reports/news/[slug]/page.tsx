import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleDetailView from "@/components/ArticleDetailView";
import { getArticleBySlug, getArticlesByBrand } from "@/data/news";

export function generateStaticParams() {
  return getArticlesByBrand("arborist-reports").map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug("arborist-reports", slug);
  if (!article) return {};

  return {
    title: `${article.title} | Prestige Arborist Reports`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function ArboristReportsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug("arborist-reports", slug);
  if (!article) notFound();

  return <ArticleDetailView article={article} />;
}
