import Link from "next/link";
import { Calendar, Clock, User, ArrowLeft } from "lucide-react";

interface Article {
  id: string;
  titleAr: string;
  slug: string | null;
  excerptAr: string;
  imageUrl: string | null;
  author: string;
  authorRole: string | null;
  authorImage: string | null;
  publishedAt: Date;
  readTime: number;
}

export function FeaturedArticle({ article }: { article: Article }) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const articleSlug = article.slug || article.id;

  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <Link
          href={`/magazine/${articleSlug}`}
          className="group block bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
        >
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image Side */}
            <div className="relative h-[350px] md:h-[500px] overflow-hidden order-2 md:order-1">
              <img
                src={article.imageUrl || "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg"}
                alt={article.titleAr}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            </div>

            {/* Content Side */}
            <div className="p-8 md:p-12 flex flex-col justify-center order-1 md:order-2">
              <div className="inline-block mb-4">
                <span className="bg-[#a5fe3d] text-[#0C0C0F] px-6 py-2 rounded-full text-sm font-[Shubbak] font-black">
                  مقال مميز
                </span>
              </div>

              <h2 className="text-[#0C0C0F] font-[Shubbak] font-black text-4xl md:text-5xl leading-[1.2] mb-4">
                {article.titleAr}
              </h2>

              <p className="text-[#6B7280] font-[Shubbak] text-lg leading-relaxed mb-6 line-clamp-3">
                {article.excerptAr}
              </p>

              {/* Author Meta Row */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[#0C0C0F]/10">
                <div className="w-10 h-10 rounded-full bg-[#2d8a4e] flex items-center justify-center overflow-hidden">
                  {article.authorImage ? (
                    <img src={article.authorImage} alt={article.author} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>
                <div>
                  <p className="text-[#0C0C0F] font-[Shubbak] font-bold text-sm">{article.author}</p>
                  {article.authorRole && (
                    <p className="text-[#6B7280] font-[Shubbak] text-xs">{article.authorRole}</p>
                  )}
                </div>
                <div className="mr-auto flex items-center gap-4 text-[#6B7280] text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span className="font-[Shubbak]">{formattedDate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span className="font-[Shubbak]">{article.readTime} دقائق قراءة</span>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="flex items-center gap-2 text-[#2d8a4e] font-[Shubbak] font-bold group-hover:gap-4 transition-all">
                <span>اقرأ المقال</span>
                <ArrowLeft className="w-5 h-5" />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
