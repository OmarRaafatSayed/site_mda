import Link from "next/link";
import { Calendar, ArrowLeft } from "lucide-react";

interface Article {
  id: string;
  titleAr: string;
  slug: string | null;
  excerptAr: string;
  imageUrl: string | null;
  category: string;
  publishedAt: Date;
}

interface ArticlesGridProps {
  title: string;
  articles: Article[];
  variant?: "light" | "dark";
}

export function ArticlesGrid({ title, articles, variant = "light" }: ArticlesGridProps) {
  const isDark = variant === "dark";
  const bgColor = isDark ? "bg-[#0C0C0F]" : "bg-[#FFFFFF]";
  const textColor = isDark ? "text-white" : "text-[#0C0C0F]";
  const secondaryColor = isDark ? "text-[#c9c5b2]" : "text-[#6B7280]";
  const cardBg = isDark ? "bg-[#1a1a1a]" : "bg-white";
  const borderColor = isDark ? "border-[#2d8a4e]/20" : "border-[#0C0C0F]/10";
  const hoverBorder = isDark ? "hover:border-[#2d8a4e]/50" : "hover:border-[#2d8a4e]/30";

  return (
    <section className={`py-12 px-6 ${bgColor}`}>
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-3xl md:text-4xl font-[Shubbak] font-black ${textColor} mb-8 flex items-center gap-3`}>
          <div className="w-1 h-10 bg-gradient-to-b from-[#2d8a4e] to-[#a5fe3d] rounded-full"></div>
          {title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => {
            const formattedDate = new Date(article.publishedAt).toLocaleDateString("ar-EG", {
              year: "numeric",
              month: "long",
              day: "numeric",
            });

            const categoryLabel = article.category === "news" ? "أخبار" : "مقالات";
            const categoryColor = article.category === "news" ? "bg-[#2d8a4e]" : "bg-purple-500";
            const articleSlug = article.slug || article.id;

            return (
              <Link
                key={article.id}
                href={`/magazine/${articleSlug}`}
                className={`group ${cardBg} rounded-2xl border ${borderColor} ${hoverBorder} overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={article.imageUrl || "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg"}
                    alt={article.titleAr}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 ${isDark ? "bg-gradient-to-t from-[#1a1a1a] to-transparent" : "bg-gradient-to-t from-black/30 to-transparent"}`}></div>

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`${categoryColor} text-white px-3 py-1 rounded-full text-xs font-[Shubbak] font-bold`}>
                      {categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className={`${textColor} font-[Shubbak] font-bold text-xl leading-tight mb-3 line-clamp-2 group-hover:text-[#2d8a4e] transition-colors`}>
                    {article.titleAr}
                  </h3>

                  <p className={`${secondaryColor} font-[Shubbak] text-sm leading-relaxed mb-4 line-clamp-2`}>
                    {article.excerptAr}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className={`flex items-center gap-2 ${secondaryColor} text-xs font-[Shubbak]`}>
                      <Calendar className="w-4 h-4" />
                      {formattedDate}
                    </div>
                    <div className="flex items-center gap-1 text-[#2d8a4e] text-sm font-[Shubbak] font-bold">
                      <span>اقرأ المزيد</span>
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
