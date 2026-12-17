import { User, Share2 } from "lucide-react";
import { ShareButtons } from "./ShareButtons";

interface Article {
  id: string;
  titleAr: string;
  slug: string | null;
  tags: string[];
  author: string;
  authorRole: string | null;
  authorImage: string | null;
}

export function ArticleFooter({ article }: { article: Article }) {
  return (
    <div className="bg-white border-t border-[#0C0C0F]/10 py-12">
      <div className="max-w-[680px] mx-auto px-6">
        {/* Tags Section */}
        {article.tags && article.tags.length > 0 && (
          <div className="mb-8">
            <h3 className="font-[Shubbak] font-bold text-[#0C0C0F] mb-4">الوسوم:</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-[#FAFAFA] text-[#6B7280] px-4 py-2 rounded-full text-sm font-[Shubbak] border border-[#0C0C0F]/10"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Author Bio Box */}
        <div className="bg-[#FAFAFA] rounded-xl p-8 border border-[#0C0C0F]/10 mb-8">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-full bg-[#2d8a4e] flex items-center justify-center overflow-hidden flex-shrink-0">
              {article.authorImage ? (
                <img src={article.authorImage} alt={article.author} className="w-full h-full object-cover" />
              ) : (
                <User className="w-10 h-10 text-white" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-[Shubbak] font-black text-xl text-[#0C0C0F] mb-1">
                {article.author}
              </h3>
              {article.authorRole && (
                <p className="font-[Shubbak] text-[#6B7280] mb-3">{article.authorRole}</p>
              )}
              <p className="font-[Shubbak] text-[#6B7280] text-sm leading-relaxed">
                كاتب ومحرر في نادي مدى لكرة القدم، متخصص في تغطية الأخبار الرياضية وتقديم المحتوى التدريبي والتحفيزي للاعبين.
              </p>
            </div>
          </div>
        </div>

        {/* Share Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-[#FAFAFA] rounded-xl border border-[#0C0C0F]/10">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#2d8a4e]" />
            <span className="font-[Shubbak] font-bold text-[#0C0C0F]">شارك هذا المقال</span>
          </div>
          <ShareButtons article={article} />
        </div>
      </div>
    </div>
  );
}
