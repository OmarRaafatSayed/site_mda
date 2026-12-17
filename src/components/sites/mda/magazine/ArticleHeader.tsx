import Link from "next/link";
import { Calendar, Clock, User, Share2, ChevronRight, Tag } from "lucide-react";
import { ShareButtons } from "./ShareButtons";

interface Article {
  id: string;
  titleAr: string;
  slug: string | null;
  excerptAr: string;
  imageUrl: string | null;
  category: string;
  author: string;
  authorRole: string | null;
  authorImage: string | null;
  publishedAt: Date;
  readTime: number;
}

export function ArticleHeader({ article }: { article: Article }) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const categoryLabel = article.category === "news" ? "أخبار" : "مقالات";
  const categoryColor = article.category === "news" ? "bg-[#2d8a4e]" : "bg-purple-500";

  return (
    <div className="bg-white border-b border-[#0C0C0F]/10">
      <div className="max-w-6xl mx-auto px-6 py-24 pt-36">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#6B7280] font-[Shubbak] mb-8">
          <Link href="/" className="hover:text-[#2d8a4e] transition-colors">
            الرئيسية
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/magazine" className="hover:text-[#2d8a4e] transition-colors">
            المجلة
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#0C0C0F] font-bold truncate">{article.titleAr}</span>
        </nav>

        {/* Category Badge */}
        <div className="mb-6">
          <span className={`inline-flex items-center gap-2 ${categoryColor} text-white px-4 py-2 rounded-full text-sm font-[Shubbak] font-bold`}>
            <Tag className="w-4 h-4" />
            {categoryLabel}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-[Shubbak] font-black text-5xl md:text-6xl text-[#0C0C0F] leading-[1.1] mb-6 max-w-4xl">
          {article.titleAr}
        </h1>

        {/* Excerpt */}
        {article.excerptAr && (
          <p className="font-[Shubbak] text-xl md:text-2xl text-[#6B7280] italic leading-relaxed mb-8 max-w-3xl">
            {article.excerptAr}
          </p>
        )}

        {/* Author Row */}
        <div className="flex flex-wrap items-center gap-6 pb-6 border-b border-[#0C0C0F]/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#2d8a4e] flex items-center justify-center overflow-hidden">
              {article.authorImage ? (
                <img src={article.authorImage} alt={article.author} className="w-full h-full object-cover" />
              ) : (
                <User className="w-6 h-6 text-white" />
              )}
            </div>
            <div>
              <p className="text-[#0C0C0F] font-[Shubbak] font-bold">{article.author}</p>
              {article.authorRole && (
                <p className="text-[#6B7280] font-[Shubbak] text-sm">{article.authorRole}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-6 text-[#6B7280] text-sm font-[Shubbak]">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              {formattedDate}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              {article.readTime} دقائق قراءة
            </div>
          </div>

          <div className="mr-auto">
            <ShareButtons article={article} />
          </div>
        </div>
      </div>

      {/* Hero Image */}
      {article.imageUrl && (
        <div className="max-w-6xl mx-auto px-6 pb-12">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={article.imageUrl}
              alt={article.titleAr}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}
