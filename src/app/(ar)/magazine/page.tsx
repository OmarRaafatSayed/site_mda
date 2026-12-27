import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { MagazineHeroNew } from "@/components/sites/mda/magazine/MagazineHeroNew";
import { FeaturedArticle } from "@/components/sites/mda/magazine/FeaturedArticle";
import { ArticlesGrid } from "@/components/sites/mda/magazine/ArticlesGrid";
import { CategoriesFilter } from "@/components/sites/mda/magazine/CategoriesFilter";
import { NewsletterSection } from "@/components/sites/mda/magazine/NewsletterSection";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "مجلة مدى — MDA Football Club",
  description: "خليك على اطلاع بآخر أخبار المداويا، اكتشف خطط التدريب، واحصل على نصائح قيّمة من أفضل المدربين.",
};

export const revalidate = 60;
export const dynamic = "force-dynamic";

/**
 * Category validation - only allow known categories
 */
const VALID_CATEGORIES = ["news", "magazine", "الكل"] as const;
type ValidCategory = typeof VALID_CATEGORIES[number];

function isValidCategory(category: string | undefined): category is ValidCategory {
  if (!category) return true; // undefined is valid (shows all)
  return VALID_CATEGORIES.includes(category as ValidCategory);
}

export default async function MagazinePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  // Validate category parameter
  if (category && !isValidCategory(category)) {
    // If invalid category, treat as "show all" rather than error
    console.warn(`[Magazine] Invalid category parameter: ${category}`);
  }

  const validatedCategory = category && isValidCategory(category) ? category : undefined;

  const articles = await prisma.news_articles.findMany({
    where: {
      isActive: true, // CRITICAL: Only active articles
      ...(validatedCategory && validatedCategory !== "الكل" 
        ? { category: validatedCategory } 
        : {}
      ),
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
    },
    orderBy: [
      { isFeatured: "desc" },
      { publishedAt: "desc" }
    ],
    take: 50,
  });

  // Double-check all articles are active
  const activeArticles = articles.filter(a => a.isActive);

  const featuredArticle = activeArticles.find(a => a.isFeatured) || activeArticles[0];
  const newsArticles = activeArticles.filter(a => a.category === "news" && a.id !== featuredArticle?.id).slice(0, 6);
  const magazineArticles = activeArticles.filter(a => a.category === "magazine" && a.id !== featuredArticle?.id).slice(0, 6);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAFAFA]">
        <MagazineHeroNew />

        <div className="max-w-7xl mx-auto px-6 py-12">
          <CategoriesFilter currentCategory={validatedCategory} />
        </div>

        {featuredArticle && <FeaturedArticle article={featuredArticle} />}

        {newsArticles.length > 0 && (
          <ArticlesGrid
            title="أخبار مدى"
            articles={newsArticles}
            variant="light"
          />
        )}

        {magazineArticles.length > 0 && (
          <ArticlesGrid
            title="مقالات مدى"
            articles={magazineArticles}
            variant="dark"
          />
        )}

        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
