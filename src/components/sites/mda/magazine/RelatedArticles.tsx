import Link from "next/link";
import { Calendar, ArrowLeft } from "lucide-react";

interface Article {
  id: string;
  titleAr: string;
  slug: string | null;
  contentAr: string;
  imageUrl: string | null;
  category: string;
  publishedAt: Date;
}

export function RelatedArticles({ articles }: { articles: Article[] }) {
  return (
    <section className="bg-white py-16 border-t border-[#0C0C0F]/10">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-[Shubbak] font-black text-[#0C0C0F] mb-8 flex items-center gap-3">
          <div className="w-1 h-10 bg-gradient-to-b from-[#2d8a4e] to-[#a5fe3d] rounded-full"></div>
          مقالات ذات صلة
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => {
            const formattedDate = new Date(article.publishedAt).toLocaleDateString("ar-EG", {
              year: "numeric",
              month: "short",
              day: "numeric",
            });

            const categoryLabel = article.category === "news" ? "أخبار" : "مقالات";
            const articleSlug = article.slug || article.id;

            return (
              <Link
                key={article.id}
                href={`/magazine/${articleSlug}`}
                className="group bg-[#FAFAFA] rounded-2xl border border-[#0C0C0F]/10 hover:border-[#2d8a4e]/30 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {article.imageUrl && (
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.titleAr}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                )}

                <div className="p-6">
                  <div className="text-xs font-[Shubbak] font-bold text-[#2d8a4e] mb-2">
                    {categoryLabel}
                  </div>
                  <h3 className="text-lg font-[Shubbak] font-bold text-[#0C0C0F] mb-2 line-clamp-2 group-hover:text-[#2d8a4e] transition-colors">
                    {article.titleAr}
                  </h3>
                  <p className="text-sm font-[Shubbak] text-[#6B7280] line-clamp-2 mb-4">
                    {article.contentAr.substring(0, 100)}...
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-[#6B7280] font-[Shubbak]">
                      <Calendar className="w-4 h-4" />
                      {formattedDate}
                    </div>
                    <div className="flex items-center gap-1 text-[#2d8a4e] font-[Shubbak] font-bold">
                      <span>اقرأ</span>
                      <ArrowLeft className="w-4 h-4 group-hover:translate-x-[-4px] transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
