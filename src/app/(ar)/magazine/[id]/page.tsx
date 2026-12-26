import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { prisma } from "@/lib/prisma";
import { ArticleHeader } from "@/components/sites/mda/magazine/ArticleHeader";
import { ArticleContent } from "@/components/sites/mda/magazine/ArticleContent";
import { ArticleFooter } from "@/components/sites/mda/magazine/ArticleFooter";
import { RelatedArticles } from "@/components/sites/mda/magazine/RelatedArticles";
import { ReadingProgress } from "@/components/sites/mda/magazine/ReadingProgress";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const article = await prisma.news_articles.findFirst({
    where: {
      OR: [{ id }, { slug: id }],
    },
  });

  if (!article) {
    return {
      title: "المقال غير موجود",
    };
  }

  return {
    title: article.seoTitle || `${article.titleAr} — مجلة مدى`,
    description: article.seoDescription || article.excerptAr || article.contentAr.substring(0, 160),
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const article = await prisma.news_articles.findFirst({
    where: {
      OR: [{ id }, { slug: id }],
    },
  });

  if (!article || !article.isActive) {
    notFound();
  }

  const relatedArticles = await prisma.news_articles.findMany({
    where: {
      id: { not: article.id },
      category: article.category,
      isActive: true,
    },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });

  const finalRelated =
    relatedArticles.length > 0
      ? relatedArticles
      : await prisma.news_articles.findMany({
          where: {
            id: { not: article.id },
            isActive: true,
          },
          orderBy: { publishedAt: "desc" },
          take: 3,
        });

  const articleWithTags = {
    ...article,
    tags: JSON.parse(article.tags)
  };

  return (
    <>
      <Navbar />
      <ReadingProgress />
      <main className="min-h-screen bg-[#FAFAFA]">
        <ArticleHeader article={articleWithTags} />
        <ArticleContent article={articleWithTags} />
        <ArticleFooter article={articleWithTags} />
        {finalRelated.length > 0 && <RelatedArticles articles={finalRelated.map(a => ({...a, tags: JSON.parse(a.tags)}))} />}
      </main>
      <Footer />
    </>
  );
}
