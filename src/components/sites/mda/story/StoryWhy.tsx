import Image from "next/image";
import Link from "next/link";

export function StoryWhy() {
  return (
    <section className="bg-[#F5F5F5] py-24 px-6 md:px-11">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <div className="relative">
          <Image
            src="/wp/wp-content/uploads/2024/11/rex-football-club-training.jpeg"
            alt="تدريبات نادي مدى"
            width={1280}
            height={711}
            className="w-full rounded-2xl object-cover"
            priority
          />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-6">
          <span className="text-[#0C0C0F]/40 font-[Shubbak] text-sm tracking-widest">
            [ لماذا تختار ريكس ]
          </span>
          <h2 className="font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F] leading-tight">
            <span>من اللحظة الأولى، </span>
            <br />
            <span className="text-[#2A8754]">لم يكن مجرد حلم!</span>
          </h2>
          <p className="font-[Shubbak] text-[#0C0C0F]/70 text-base leading-relaxed">
            <span className="block mb-3">
              كان تحدي صريح لكسر القواعد في عالم كرة القدم
            </span>
            <span>
              التحدي بدأ عندما قررنا أن نبني نادي مصري يواكب أرقى المعايير العالمية، كل ما يحتاجه لاعب كرة القدم ليصل إلى أقصى إمكاناته.. حلمنا بتوفير بيئة مثالية للاعبين المصريين الشابة، بيئة تجمع بين أحدث التقنيات والخبرات التدريبية.
            </span>
          </p>
          <Link
            href="#idea"
            className="inline-flex items-center gap-2 text-[#0C0C0F] font-[Shubbak] font-bold text-sm border-b border-[#0C0C0F] pb-1 w-fit hover:text-[#2A8754] hover:border-[#2A8754] transition-colors"
          >
            المزيد
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}
