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

export const dynamic = "force-dynamic";

/**
 * Article ID/slug validation regex
 * Allows: lowercase letters, numbers, hyphens, underscores, and uppercase for cuid format
 */
const ARTICLE_ID_REGEX = /^[a-zA-Z0-9_-]{1,200}$/;

/**
 * Validates and normalizes article identifier
 * @returns normalized ID or null if invalid
 */
function validateArticleId(id: string): string | null {
  if (!id || typeof id !== 'string') return null;
  
  const normalized = id.trim();
  
  // Check length
  if (normalized.length === 0 || normalized.length > 200) return null;
  
  // Check format
  if (!ARTICLE_ID_REGEX.test(normalized)) return null;
  
  return normalized;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  
  // Validate ID before querying
  const validatedId = validateArticleId(id);
  if (!validatedId) {
    return {
      title: "Invalid Article ID",
    };
  }

  const article = await prisma.news_articles.findFirst({
    where: {
      OR: [
        { id: validatedId },
        { slug: validatedId }
      ],
      isActive: true, // Only active articles
    },
    select: {
      titleAr: true,
      excerptAr: true,
      contentAr: true,
      seoTitle: true,
      seoDescription: true,
      isActive: true,
    },
  });

  if (!article || !article.isActive) {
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

  // Validate ID before querying
  const validatedId = validateArticleId(id);
  if (!validatedId) {
    // Return 404 for invalid ID format
    notFound();
  }

  const article = await prisma.news_articles.findFirst({
    where: {
      OR: [
        { id: validatedId },
        { slug: validatedId }
      ],
      isActive: true, // CRITICAL: Only return active articles
    },
    select: {
      id: true,
      titleAr: true,
      slug: true,
      excerptAr: true,
      contentAr: true,
      imageUrl: true,
      category: true,
      tags: true,
      isFeatured: true,
      isActive: true,
      publishedAt: true,
      readTime: true,
      seoTitle: true,
      seoDescription: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  // Double-check article exists and is active
  if (!article || !article.isActive) {
    notFound();
  }

  // Fetch related articles (same category, excluding current article)
  const relatedArticles = await prisma.news_articles.findMany({
    where: {
      id: { not: article.id },
      category: article.category,
      isActive: true, // Only active articles
    },
    select: {
      id: true,
      titleAr: true,
      slug: true,
      excerptAr: true,
      contentAr: true,
      imageUrl: true,
      category: true,
      tags: true,
      publishedAt: true,
      readTime: true,
    },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });

  // Fallback to general articles if no related found
  const finalRelated =
    relatedArticles.length > 0
      ? relatedArticles
      : await prisma.news_articles.findMany({
          where: {
            id: { not: article.id },
            isActive: true, // Only active articles
          },
          select: {
            id: true,
            titleAr: true,
            slug: true,
            excerptAr: true,
            contentAr: true,
            imageUrl: true,
            category: true,
            tags: true,
            publishedAt: true,
            readTime: true,
          },
          orderBy: { publishedAt: "desc" },
          take: 3,
        });

  // Parse tags safely (handle malformed JSON)
  let parsedTags: string[] = [];
  try {
    parsedTags = JSON.parse(article.tags);
    if (!Array.isArray(parsedTags)) {
      console.warn(`[Magazine] Invalid tags format for article ${article.id}: not an array`);
      parsedTags = [];
    }
  } catch (error) {
    console.error(`[Magazine] Failed to parse tags for article ${article.id}:`, error);
    parsedTags = [];
  }

  const articleWithTags = {
    ...article,
    tags: parsedTags
  };

  // Parse tags for related articles safely
  const relatedWithTags = finalRelated.map(a => {
    let tags: string[] = [];
    try {
      tags = JSON.parse(a.tags);
      if (!Array.isArray(tags)) tags = [];
    } catch {
      tags = [];
    }
    return { ...a, tags };
  });

  return (
    <>
      <Navbar />
      <ReadingProgress />
      <main className="min-h-screen bg-[#FAFAFA]">
        <ArticleHeader article={articleWithTags} />
        <ArticleContent article={articleWithTags} />
        <ArticleFooter article={articleWithTags} />
        {relatedWithTags.length > 0 && <RelatedArticles articles={relatedWithTags} />}
      </main>
      <Footer />
    </>
  );
}
