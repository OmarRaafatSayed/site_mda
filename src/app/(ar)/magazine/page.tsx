import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { MagazineHero } from "@/components/sites/mda/magazine/MagazineHero";
import { MagazineGrid } from "@/components/sites/mda/magazine/MagazineGrid";
import { MagazineNewsletter } from "@/components/sites/mda/magazine/MagazineNewsletter";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Calendar, ArrowUpLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "المجلة — MDA Football Club",
  description: "أخبار ومقالات نادي مدى لكرة القدم",
};

export const revalidate = 60;

export default async function MagazinePage() {
  const articles = await prisma.news_articles.findMany({
    where: { isActive: true },
    orderBy: { publishedAt: "desc" },
    take: 12,
  });

  const featuredArticle = articles[0];
  const newsArticles = articles.filter(a => a.category === "news").slice(0, 6);
  const magazineArticles = articles.filter(a => a.category === "magazine").slice(0, 6);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0a0a0a]">
        <MagazineHero />

        {/* Featured Article */}
        {featuredArticle && (
          <section className="py-12 px-6">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-[#2d8a4e] to-[#a5fe3d] rounded-full"></div>
                المقال المميز
              </h2>
              <Link
                href={`/magazine/${featuredArticle.id}`}
                className="group block bg-[#0C0C0F] rounded-3xl border border-[#2d8a4e]/20 overflow-hidden hover:border-[#2d8a4e]/50 transition-all duration-300"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-[300px] md:h-[400px] overflow-hidden">
                    <img
                      src={featuredArticle.imageUrl || "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg"}
                      alt={featuredArticle.titleAr}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="inline-block mb-4">
                      <span className="bg-gradient-to-r from-[#2d8a4e] to-[#246d3d] text-white px-4 py-2 rounded-full text-sm font-bold">
                        {featuredArticle.category === "news" ? "أخبار" : "مقالات"}
                      </span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black text-white mb-4 group-hover:text-[#a5fe3d] transition-colors">
                      {featuredArticle.titleAr}
                    </h3>
                    <p className="text-lg text-[#c9c5b2] mb-6 line-clamp-3">
                      {featuredArticle.contentAr.substring(0, 200)}...
                    </p>
                    <div className="flex items-center gap-4 text-sm text-[#c9c5b2]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(featuredArticle.publishedAt).toLocaleDateString("ar-EG", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-[#a5fe3d] font-bold group-hover:gap-4 transition-all">
                      <span>اقرأ المزيد</span>
                      <ArrowUpLeft className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* News Grid */}
        {newsArticles.length > 0 && (
          <section className="py-12 px-6 bg-[#0C0C0F]">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-[#2d8a4e] to-[#a5fe3d] rounded-full"></div>
                أخبار مدى
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {newsArticles.map((article: any) => (
                  <Link
                    key={article.id}
                    href={`/magazine/${article.id}`}
                    className="group bg-[#1a1a1a] rounded-2xl border border-[#2d8a4e]/20 overflow-hidden hover:border-[#2d8a4e]/50 transition-all duration-300 hover:scale-105"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={article.imageUrl || "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg"}
                        alt={article.titleAr}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
                      <div className="absolute top-4 right-4">
                        <span className="bg-[#2d8a4e] text-white px-3 py-1 rounded-full text-xs font-bold">
                          أخبار
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-[#a5fe3d] transition-colors">
                        {article.titleAr}
                      </h3>
                      <p className="text-sm text-[#c9c5b2] mb-4 line-clamp-2">
                        {article.contentAr.substring(0, 100)}...
                      </p>
                      <div className="flex items-center gap-2 text-xs text-[#c9c5b2]">
                        <Calendar className="w-4 h-4" />
                        {new Date(article.publishedAt).toLocaleDateString("ar-EG")}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Magazine Articles */}
        {magazineArticles.length > 0 && (
          <section className="py-12 px-6">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-[#2d8a4e] to-[#a5fe3d] rounded-full"></div>
                مقالات مدى
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {magazineArticles.map((article: any) => (
                  <Link
                    key={article.id}
                    href={`/magazine/${article.id}`}
                    className="group bg-[#0C0C0F] rounded-2xl border border-[#2d8a4e]/20 overflow-hidden hover:border-[#2d8a4e]/50 transition-all duration-300 hover:scale-105"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={article.imageUrl || "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg"}
                        alt={article.titleAr}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
                      <div className="absolute top-4 right-4">
                        <span className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                          مقالات
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-[#a5fe3d] transition-colors">
                        {article.titleAr}
                      </h3>
                      <p className="text-sm text-[#c9c5b2] mb-4 line-clamp-2">
                        {article.contentAr.substring(0, 100)}...
                      </p>
                      <div className="flex items-center gap-2 text-xs text-[#c9c5b2]">
                        <Calendar className="w-4 h-4" />
                        {new Date(article.publishedAt).toLocaleDateString("ar-EG")}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <MagazineNewsletter />
      </main>
      <Footer />
    </>
  );
}