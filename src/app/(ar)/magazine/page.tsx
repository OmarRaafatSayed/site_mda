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

export default async function MagazinePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const articles = await prisma.news_articles.findMany({
    where: {
      isActive: true,
      ...(category && category !== "الكل" ? { category } : {}),
    },
    orderBy: [
      { isFeatured: "desc" },
      { publishedAt: "desc" }
    ],
    take: 50,
  });

  const featuredArticle = articles.find(a => a.isFeatured) || articles[0];
  const newsArticles = articles.filter(a => a.category === "news" && a.id !== featuredArticle?.id).slice(0, 6);
  const magazineArticles = articles.filter(a => a.category === "magazine" && a.id !== featuredArticle?.id).slice(0, 6);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAFAFA]">
        <MagazineHeroNew />

        <div className="max-w-7xl mx-auto px-6 py-12">
          <CategoriesFilter currentCategory={category} />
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
