import Image from "next/image";

export function AboutSection() {
  return (
    <section id="explore" className="bg-[#F5F5F5] py-24 px-6 md:px-11">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Text side */}
        <div className="flex flex-col gap-6 order-2 md:order-1">
          <span className="text-[#0C0C0F]/50 font-[Shubbak] text-sm tracking-widest">
            [ ملناش آخر ]
          </span>
          <h2 className="font-[Shubbak] font-black text-4xl md:text-5xl leading-tight text-[#0C0C0F]">
            <span>أهلًا بيك في </span>
            <span className="text-[#2A8754]">عالمنا مدى</span>
          </h2>
          <p className="font-[Shubbak] text-base text-[#0C0C0F]/70 leading-relaxed max-w-md">
            الموهبة مش بس في رجليك، الموهبة الحقيقية في انضباطك.. الانضباط يأتي أولاً وبعده كل شيء.
          </p>
        </div>

        {/* Image side */}
        <div className="relative order-1 md:order-2">
          <Image
            src="/wp/wp-content/uploads/2024/11/rex-football-club-training.jpeg"
            alt="تدريبات نادي مدى"
            width={1280}
            height={711}
            className="w-full rounded-2xl object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Floating player SVG */}
          <div className="absolute -bottom-6 -start-6 hidden md:block pointer-events-none">
            <Image
              src="/wp/wp-content/uploads/2024/11/football-player-rixawy-prim.svg"
              alt=""
              width={120}
              height={160}
            />
          </div>
        </div>
      </div>

      {/* Join form panel */}
      <div
        id="join-panel"
        className="mt-24 max-w-lg mx-auto bg-[#0C0C0F] rounded-3xl p-8 flex flex-col gap-6"
      >
        <h3 className="font-[Shubbak] font-black text-2xl text-white leading-snug">
          <span>خليك مداوي، </span>
          <span className="text-[#AFFE3D]">انضم إلى نادي مدى الآن!⚽</span>
        </h3>
        <form className="flex flex-col gap-4">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="اسمك الأول"
              className="flex-1 bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
            />
            <input
              type="text"
              placeholder="اسمك الاخير"
              className="flex-1 bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
            />
          </div>
          <input
            type="email"
            placeholder="بريدك الإلكتروني"
            className="bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
          />
          <input
            type="tel"
            placeholder="الهاتف المحمول"
            className="bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
          />
          <button
            type="submit"
            className="mt-2 bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm py-3 rounded-full hover:bg-[#BEB9A5] hover:text-[#0C0C0F] transition-colors"
          >
            انضم لنادي مدى
          </button>
        </form>
      </div>
    </section>
  );
}
