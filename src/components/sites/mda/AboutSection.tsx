import Image from "next/image";
import { getSectionByKey } from "@/lib/content";

const defaultContent = {
  ar: {
    tag:        "[ ملناش آخر ]",
    heading1:   "أهلًا بيك في ",
    heading2:   "عالمنا مدى",
    body:       "الموهبة مش بس في رجليك، الموهبة الحقيقية في انضباطك.. الانضباط يأتي أولاً وبعده كل شيء.",
    imgAlt:     "تدريبات نادي مدى",
    imgUrl:     "/wp/wp-content/uploads/2024/11/rex-football-club-training.jpeg",
    joinTitle1: "خليك مداوي، ",
    joinTitle2: "انضم إلى نادي مدى الآن! ⚽",
    firstName:  "اسمك الأول",
    lastName:   "اسمك الاخير",
    email:      "بريدك الإلكتروني",
    phone:      "الهاتف المحمول",
    submit:     "انضم لنادي مدى",
  },
  en: {
    tag:        "[ WON'T STOP ]",
    heading1:   "Welcome to our ",
    heading2:   "MDA world.",
    body:       "Talent is not just in your leg; true talent lies in your DISCIPLINE … so DISCIPLINE comes first, then everything.",
    imgAlt:     "MDA training",
    imgUrl:     "/wp/wp-content/uploads/2024/11/rex-football-club-training.jpeg",
    joinTitle1: "Be a Mdawy, ",
    joinTitle2: "Join Mda Club Now! ⚽",
    firstName:  "First name",
    lastName:   "Last name",
    email:      "Email",
    phone:      "Phone",
    submit:     "Apply now!",
    conditions: "** Know more about Mda Club join conditions.",
  },
} as const;

type AboutData = {
  tag?: string;
  heading1?: string;
  heading2?: string;
  body?: string;
  imgAlt?: string;
  imgUrl?: string;
  joinTitle1?: string;
  joinTitle2?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  submit?: string;
  conditions?: string;
};

export async function AboutSection({ lang = "ar" }: { lang?: "ar" | "en" }) {
  // Fetch about data from DB with fallback to defaults
  const aboutData = await getSectionByKey<AboutData>(
    "about",
    defaultContent[lang]
  );
  
  const c = aboutData || defaultContent[lang];
  const isAr = lang === "ar";

  return (
    <section id="explore" className="bg-[#F5F5F5] py-16 md:py-20 px-6 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-start">

        {/* ── LEFT column: white join-form card ── */}
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm flex flex-col gap-6 order-2 md:order-1">
          <h3 className="font-[Shubbak] font-black text-2xl text-[#0C0C0F] leading-snug">
            {c.joinTitle1}
            <span className="text-[#2A8754]">{c.joinTitle2}</span>
          </h3>
          <form className="flex flex-col gap-4">
            <div className={`flex gap-3 ${isAr ? "flex-row-reverse" : ""}`}>
              <input
                type="text"
                placeholder={c.firstName}
                className="flex-1 bg-transparent border-b border-[#0C0C0F]/20 text-[#0C0C0F] font-[Shubbak] text-sm py-2 outline-none placeholder:text-[#0C0C0F]/40 focus:border-[#2A8754] transition-colors"
              />
              <input
                type="text"
                placeholder={c.lastName}
                className="flex-1 bg-transparent border-b border-[#0C0C0F]/20 text-[#0C0C0F] font-[Shubbak] text-sm py-2 outline-none placeholder:text-[#0C0C0F]/40 focus:border-[#2A8754] transition-colors"
              />
            </div>
            <input
              type="email"
              placeholder={c.email}
              className="bg-transparent border-b border-[#0C0C0F]/20 text-[#0C0C0F] font-[Shubbak] text-sm py-2 outline-none placeholder:text-[#0C0C0F]/40 focus:border-[#2A8754] transition-colors"
            />
            <input
              type="tel"
              placeholder={c.phone}
              className="bg-transparent border-b border-[#0C0C0F]/20 text-[#0C0C0F] font-[Shubbak] text-sm py-2 outline-none placeholder:text-[#0C0C0F]/40 focus:border-[#2A8754] transition-colors"
            />
            <button
              type="submit"
              className="mt-2 bg-[#BEB9A5] text-[#0C0C0F] font-[Shubbak] font-bold text-sm py-3 rounded-full hover:bg-[#2A8754] hover:text-white transition-colors"
            >
              {c.submit}
            </button>
          </form>
        </div>

        {/* ── RIGHT column: tag + heading + body + stadium photo ── */}
        <div className="flex flex-col gap-6 order-1 md:order-2">
          <span className="text-[#0C0C0F]/50 font-[Shubbak] text-sm tracking-widest">
            {c.tag}
          </span>
          <h2 className="font-[Shubbak] font-black text-4xl md:text-5xl leading-tight text-[#0C0C0F]">
            {c.heading1}
            <span className="text-[#2A8754]">{c.heading2}</span>
          </h2>
          {lang === "en" ? (
            <p className="font-[Shubbak] text-base text-[#0C0C0F]/70 leading-relaxed">
              Talent is not just in your leg; true talent lies in your{" "}
              <span className="text-[#2A8754] font-bold">DISCIPLINE</span> … so
              DISCIPLINE comes first, then everything.
            </p>
          ) : (
            <p className="font-[Shubbak] text-base text-[#0C0C0F]/70 leading-relaxed">
              {c.body}
            </p>
          )}
          {"conditions" in c && (
            <p className="font-[Shubbak] text-sm text-[#0C0C0F]/50 leading-relaxed">
              {c.conditions}
            </p>
          )}

          {/* Stadium photo */}
          <div className="relative rounded-2xl overflow-hidden mt-2">
            <Image
              src={c.imgUrl || defaultContent[lang].imgUrl}
              alt={c.imgAlt || defaultContent[lang].imgAlt}
              width={1280}
              height={711}
              className="w-full object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {isAr && (
              <div className="absolute -bottom-4 -start-4 hidden md:block pointer-events-none">
                <Image
                  src="/wp/wp-content/uploads/2024/11/football-player-rixawy-prim.svg"
                  alt=""
                  width={110}
                  height={150}
                />
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
