import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { MagazineHero } from "@/components/sites/mda/magazine/MagazineHero";
import { MagazineGrid } from "@/components/sites/mda/magazine/MagazineGrid";
import { MagazineNewsletter } from "@/components/sites/mda/magazine/MagazineNewsletter";
import { prisma } from "@/lib/prisma";
// 1. استيراد التايبس من بريزما (لو مش شغالة، شوف الملاحظة تحت)
import type { NewsArticle } from "@prisma/client"; 

export const metadata: Metadata = {
  title: "المجلة — MDA Football Club",
  description: "أخبار ومقالات نادي مدى لكرة القدم",
};

export const revalidate = 60;

export default async function MagazinePage() {
  const articles = await prisma.newsArticle.findMany({
    where: { isActive: true },
    orderBy: { publishedAt: "desc" },
    take: 9,
  });

  // 2. إضافة التايب للـ article هنا
  const news = articles.slice(0, 3).map((article: NewsArticle) => ({
    href: `/magazine/${article.id}`,
    title: article.titleAr,
    img: article.imageUrl || "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "فريق التحرير",
    date: new Date(article.publishedAt).toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    excerpt: article.contentAr.substring(0, 150) + "...",
  }));

  // 3. وإضافة التايب هنا كمان
  const articlesData = articles.slice(3, 6).map((article: NewsArticle) => ({
    href: `/magazine/${article.id}`,
    title: article.titleAr,
    img: article.imageUrl || "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    author: "فريق التحرير",
    date: new Date(article.publishedAt).toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    excerpt: article.contentAr.substring(0, 150) + "...",
  }));

  return (
    <>
      <Navbar />
      <main>
        <MagazineHero />
        {news.length > 0 && <MagazineGrid title="أخبار مدى" posts={news} />}
        {articlesData.length > 0 && (
          <MagazineGrid title="مقالات مدى" posts={articlesData} dark />
        )}
        <MagazineNewsletter />
      </main>
      <Footer />
    </>
  );
}