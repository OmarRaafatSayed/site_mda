import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/sites/mda/Navbar"
import { Footer } from "@/components/sites/mda/Footer"
import { prisma } from "@/lib/prisma"
import { Calendar, User, Share2, ArrowRight, Tag } from "lucide-react"
import Link from "next/link"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const article = await prisma.news_articles.findUnique({
    where: { id },
  })

  if (!article) {
    return {
      title: "المقال غير موجود",
    }
  }

  return {
    title: `${article.titleAr} — MDA Magazine`,
    description: article.contentAr.substring(0, 160),
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const article = await prisma.news_articles.findUnique({
    where: { id },
  })

  if (!article || !article.isActive) {
    notFound()
  }

  // Fetch related articles
  const relatedArticles = await prisma.news_articles.findMany({
    where: {
      id: { not: id },
      isActive: true,
    },
    orderBy: { publishedAt: "desc" },
    take: 3,
  })

  const formattedDate = new Date(article.publishedAt).toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0a0a0a]">
        {/* Back Button */}
        <div className="bg-[#0C0C0F] border-b border-[#2d8a4e]/20">
          <div className="max-w-5xl mx-auto px-6 py-4">
            <Link
              href="/magazine"
              className="inline-flex items-center gap-2 text-[#c9c5b2] hover:text-[#a5fe3d] transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              <span className="font-bold">العودة للمجلة</span>
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        {article.imageUrl && (
          <div className="relative h-[400px] md:h-[500px] overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.titleAr}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent"></div>
          </div>
        )}

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-6 py-12 -mt-32 relative z-10">
          <article className="bg-[#0C0C0F] rounded-3xl border border-[#2d8a4e]/20 p-8 md:p-12 shadow-2xl">
            {/* Category Badge */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2d8a4e] to-[#246d3d] text-white px-4 py-2 rounded-full text-sm font-bold">
                <Tag className="w-4 h-4" />
                {article.category === "news" ? "أخبار" : "مقالات"}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              {article.titleAr}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-[#2d8a4e]/20">
              <div className="flex items-center gap-2 text-[#c9c5b2]">
                <User className="w-5 h-5" />
                <span className="font-bold">فريق التحرير</span>
              </div>
              <div className="flex items-center gap-2 text-[#c9c5b2]">
                <Calendar className="w-5 h-5" />
                <span className="font-bold">{formattedDate}</span>
              </div>
              <button className="mr-auto flex items-center gap-2 text-[#a5fe3d] hover:text-[#2d8a4e] transition-colors">
                <Share2 className="w-5 h-5" />
                <span className="font-bold">مشاركة</span>
              </button>
            </div>

            {/* Content */}
            <div className="prose prose-invert prose-lg max-w-none">
              <div className="text-[#c9c5b2] leading-relaxed whitespace-pre-wrap text-lg">
                {article.contentAr}
              </div>
            </div>

            {/* English Version */}
            {article.titleEn && article.contentEn && (
              <div className="mt-12 pt-12 border-t border-[#2d8a4e]/20">
                <h2 className="text-3xl font-black text-white mb-4">{article.titleEn}</h2>
                <div className="prose prose-invert max-w-none">
                  <div className="text-[#c9c5b2] leading-relaxed whitespace-pre-wrap">
                    {article.contentEn}
                  </div>
                </div>
              </div>
            )}
          </article>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-12">
              <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-[#2d8a4e] to-[#a5fe3d] rounded-full"></div>
                مقالات ذات صلة
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((related: any) => (
                  <Link
                    key={related.id}
                    href={`/magazine/${related.id}`}
                    className="group bg-[#0C0C0F] rounded-2xl border border-[#2d8a4e]/20 overflow-hidden hover:border-[#2d8a4e]/50 transition-all duration-300 hover:scale-105"
                  >
                    {related.imageUrl && (
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={related.imageUrl}
                          alt={related.titleAr}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
                      </div>
                    )}
                    <div className="p-6">
                      <div className="text-xs font-bold text-[#a5fe3d] mb-2">
                        {related.category === "news" ? "أخبار" : "مقالات"}
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-[#a5fe3d] transition-colors">
                        {related.titleAr}
                      </h3>
                      <p className="text-sm text-[#c9c5b2] line-clamp-2">
                        {related.contentAr.substring(0, 100)}...
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
