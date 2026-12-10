import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    href: "/post-academy-3",
    title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم",
    img: "/wp/wp-content/uploads/2021/06/blog02-720x400.jpg",
  },
  {
    href: "/post-academy-4",
    title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم",
    img: "/wp/wp-content/uploads/2021/06/blog02-720x400.jpg",
  },
  {
    href: "/post-academy-5",
    title: "كل ما تحتاج معرفته عن أكاديمية كرة القدم",
    img: "/wp/wp-content/uploads/2021/06/blog02-720x400.jpg",
  },
];

export function NewsSection() {
  return (
    <section className="bg-[#F5F5F5] py-24 px-6 md:px-11">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[#0C0C0F]/40 font-[Shubbak] text-sm tracking-widest">
              [ news and updates ]
            </span>
            <h2 className="mt-2 font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F]">
              <span>See what&apos;s </span>
              <span className="text-[#2A8754]">Happening</span>
            </h2>
            <p className="mt-3 font-[Shubbak] text-sm text-[#0C0C0F]/60 max-w-sm">
              Welcome to MDA News! Discover our latest updates, insights, and project highlights.
            </p>
          </div>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 bg-[#0C0C0F] text-white font-[Shubbak] font-bold text-sm px-6 py-3 rounded-full hover:bg-[#2A8754] transition-colors self-start md:self-auto"
          >
            more news
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Articles grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className="group flex flex-col gap-4"
            >
              <div className="overflow-hidden rounded-xl aspect-[1.8/1]">
                <Image
                  src={a.img}
                  alt={a.title}
                  width={720}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h4 className="font-[Shubbak] font-bold text-base text-[#0C0C0F] group-hover:text-[#2A8754] transition-colors">
                {a.title}
              </h4>
              <span className="inline-flex items-center gap-1 text-[#0C0C0F] font-bold text-xs uppercase tracking-wider hover:text-[#2A8754] transition-colors">
                <span className="w-6 h-px bg-current inline-block" />
                اقرأ المزيد
                <svg viewBox="0 0 12 32" className="h-4 fill-current">
                  <path d="M8.375 16L.437 8.062C-.125 7.5-.125 6.5.438 5.938s1.563-.563 2.126 0l9 9c.562.562.624 1.5.062 2.062l-9.063 9.063c-.312.312-.687.437-1.062.437s-.75-.125-1.063-.438c-.562-.562-.562-1.562 0-2.125z" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
