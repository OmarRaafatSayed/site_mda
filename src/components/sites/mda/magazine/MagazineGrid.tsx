import Image from "next/image";
import Link from "next/link";

interface Post {
  href: string;
  title: string;
  img: string;
  author: string;
  date: string;
  excerpt: string;
}

interface MagazineGridProps {
  title: string;
  posts: Post[];
  dark?: boolean;
}

export function MagazineGrid({ title, posts, dark = false }: MagazineGridProps) {
  const bg          = dark ? "bg-[#0C0C0F]" : "bg-[#F5F5F5]";
  const titleColor  = dark ? "text-white"   : "text-[#0C0C0F]";
  const cardBg      = dark ? "bg-[#1a1a1a]" : "bg-white";
  const textColor   = dark ? "text-white"   : "text-[#0C0C0F]";
  const metaColor   = dark ? "text-white/40" : "text-[#0C0C0F]/40";
  const excerptColor = dark ? "text-white/60" : "text-[#0C0C0F]/60";

  return (
    <section className={`${bg} py-16 px-6 md:px-11`}>
      <div className="max-w-7xl mx-auto">
        <h2 className={`font-[Shubbak] font-black text-2xl md:text-3xl ${titleColor} mb-10`}>
          {title}
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.href}
              href={post.href}
              className={`group ${cardBg} rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300`}
            >
              {/* Image */}
              <div className="overflow-hidden aspect-[16/9]">
                <Image
                  src={post.img}
                  alt={post.title}
                  width={640}
                  height={364}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-3">
                {/* Meta */}
                <div className={`flex items-center gap-2 font-[Shubbak] text-xs ${metaColor}`}>
                  <span>{post.author}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                </div>

                {/* Title */}
                <h3 className={`font-[Shubbak] font-bold text-base ${textColor} group-hover:text-[#2A8754] transition-colors leading-snug`}>
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className={`font-[Shubbak] text-sm ${excerptColor} leading-relaxed line-clamp-2`}>
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
