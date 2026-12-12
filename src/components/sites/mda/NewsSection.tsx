import Image from "next/image";

const content = {
  ar: {
    tag: "[ المجلة ]",
    titleBeige: "مدى",
    titleBlack: "مجلة",
    body: "خليك على اطلاع بآخر أخبار المداويا اكتشف خطط التدريب واحصل على نصائح قيمة من أفضل المدربين.",
    articles: [
      { href: "/post-academy-1", title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم", img: "/wp/wp-content/uploads/2021/06/blog02-720x400.jpg" },
      { href: "/post-academy-2", title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم", img: "/wp/wp-content/uploads/2021/06/blog02-720x400.jpg" },
      { href: "/post-academy-3", title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم", img: "/wp/wp-content/uploads/2021/06/blog02-720x400.jpg" },
    ],
  },
  en: {
    tag: "[ Magazine ]",
    titleBeige: "Mda",
    titleBlack: "Magazine",
    body: "Stay up to date with the latest Mdawya news, discover training plans, and get valuable tips from the best coaches.",
    articles: [
      { href: "/en/post-1", title: "Everything You Need to Know About Football Academy", img: "/wp/wp-content/uploads/2021/06/blog02-720x400.jpg" },
      { href: "/en/post-2", title: "Everything You Need to Know About Football Academy", img: "/wp/wp-content/uploads/2021/06/blog02-720x400.jpg" },
      { href: "/en/post-3", title: "Everything You Need to Know About Football Academy", img: "/wp/wp-content/uploads/2021/06/blog02-720x400.jpg" },
    ],
  },
} as const;

export function NewsSection({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const { tag, titleBeige, titleBlack, body, articles } = content[lang];
  const isAr = lang === "ar";

  return (
    <section className="bg-[#f5f5f5] py-24 px-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Header with 2-column grid layout */}
        <div className="grid md:grid-cols-2 gap-8 items-end mb-12">
          {/* RIGHT: Title (always first in RTL) */}
          <div className="text-right">
            <span 
              className="font-[Shubbak] text-sm font-semibold tracking-wider"
              style={{ color: "#2d8a4e" }}
            >
              {tag}
            </span>
            <h2 className="font-[Shubbak] font-black text-5xl md:text-6xl leading-none mt-2">
              <span style={{ color: "#c9c5b2" }}>{titleBeige}</span>{" "}
              <span style={{ color: "#0a0a0a" }}>{titleBlack}</span>
            </h2>
          </div>

          {/* LEFT: Description */}
          <div className="text-right">
            <p 
              className="font-[Shubbak] text-base leading-relaxed"
              style={{ color: "#666" }}
            >
              {body}
            </p>
          </div>
        </div>

        {/* 3 Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <a
              key={article.href}
              href={article.href}
              className="group flex flex-col"
            >
              <div className="overflow-hidden rounded-xl mb-4">
                <Image
                  src={article.img}
                  alt={article.title}
                  width={720}
                  height={400}
                  className="w-full h-[280px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 
                className="font-[Shubbak] font-bold text-lg leading-snug text-right"
                style={{ color: "#0a0a0a" }}
              >
                {article.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}