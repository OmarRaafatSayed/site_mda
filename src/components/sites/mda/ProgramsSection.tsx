import Link from "next/image";

// ── Cards data with CORRECT order (RIGHT to LEFT in RTL) ──────────────────
const cards = {
  ar: [
    // ROW 1 (top row, right to left)
    {
      row: 0,
      col: 0,
      title: "استشفاء",
      href: "/recovery",
      badge: null,
      icon: "/wp/wp-content/uploads/2024/10/footballer_1909621.svg",
    },
    {
      row: 0,
      col: 1,
      title: "التدريب والتعليم لكرة القدم",
      href: "/football-training",
      badge: null,
      icon: "/wp/wp-content/uploads/2024/10/football-shoot-icon-white-SL.svg",
    },
    {
      row: 0,
      col: 2,
      title: "بناء الشخصية",
      href: "/personality-building",
      badge: null,
      icon: "/wp/wp-content/uploads/2024/04/icon-4.svg",
    },
    // ROW 2 (bottom row - only "برنامج مدى برو")
    {
      row: 1,
      col: 2,
      title: "برنامج مدى برو",
      href: "/rex-fc-pro-program",
      badge: "جديد",
      icon: "/wp/wp-content/uploads/2024/10/footballer_1909621.svg",
    },
  ],
  en: [
    { row: 0, col: 0, title: "Recovery",                        href: "/en/recovery",               badge: null,  icon: "/wp/wp-content/uploads/2024/10/footballer_1909621.svg" },
    { row: 0, col: 1, title: "Football Training & Education",   href: "/en/football-training",      badge: null,  icon: "/wp/wp-content/uploads/2024/10/football-shoot-icon-white-SL.svg" },
    { row: 0, col: 2, title: "Personality Building",           href: "/en/personality-building",   badge: null,  icon: "/wp/wp-content/uploads/2024/04/icon-4.svg" },
    { row: 1, col: 2, title: "Mda FC Pro Program",              href: "/en/rex-fc-pro-program",     badge: "NEW", icon: "/wp/wp-content/uploads/2024/10/footballer_1909621.svg" },
  ],
} as const;

const marqueeItems = {
  ar: ["#مداوي", "•", "#نادي كرة القدم", "•", "#ملناش آخر"],
  en: ["#MDAWYA", "•", "#FOOTBALL CLUB", "•", "#WON'T STOP"],
};

export function ProgramsSection({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
  const list = cards[lang];

  // Split into 2 rows × 3 columns
  const row0 = list.filter((c) => c.row === 0);
  const row1 = list.filter((c) => c.row === 1);

  const items = marqueeItems[lang];

  return (
    <>
      {/* ── Main section ──────────────────────────────────────────────── */}
      <section
        id="programs"
        className="bg-[#F7F7F7] py-16 md:py-20 lg:py-24 px-6 md:px-10 lg:px-16 relative overflow-hidden"
      >
        {/* Subtle large grid background */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#0C0C0F0D 1px, transparent 1px), linear-gradient(90deg, #0C0C0F0D 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-12 lg:gap-16 items-center">

          {/* ── RIGHT: Text (first in DOM for RTL) ── */}
          <div className={`flex flex-col gap-6 ${isAr ? "text-right" : "text-left"}`}>
            <span
              className="font-[Shubbak] text-sm tracking-widest"
              style={{ color: "#1F6E43" }}
            >
              {isAr ? "[ ليه تختار مدى ]" : "[ Why choose MDA ]"}
            </span>

            <h2 className="font-[Shubbak] font-black text-4xl md:text-5xl leading-tight">
              {isAr ? (
                <>
                  <span style={{ color: "#1A1A1A" }}>نادي أحلامك: </span>
                  <span style={{ color: "#B8B29E" }}>دعم شامل</span>
                  <br />
                  <span style={{ color: "#B8B29E" }}>في مكان واحد</span>
                </>
              ) : (
                <>
                  <span style={{ color: "#1A1A1A" }}>Your Football Club: </span>
                  <span style={{ color: "#B8B29E" }}>One-Stop Support.</span>
                </>
              )}
            </h2>

            <p className="font-[Shubbak] text-base leading-relaxed max-w-md" style={{ color: "#6B6B6B" }}>
              {isAr
                ? "بنقدملك أفضل الإمكانيات وأمهر المدربين لتوفير البيئة المثالية لتحقيق أهدافك الكروية. حقق أحلامك في كرة القدم وانضم إلى مجتمع فاهم شغفك للعبة."
                : "We provide you with the best facilities and most skilled coaches to create the perfect environment for reaching your football goals. Achieve your dreams and join a community that understands your passion for the game."}
            </p>
          </div>

          {/* ── LEFT: 2×3 cards grid ── */}
          <div className="grid grid-cols-3 gap-4">
            {/* Row 1 */}
            {row0.map((p) => (
              <ProgramCard key={p.href} {...p} isAr={isAr} />
            ))}
            {/* Row 2 */}
            {row1.map((p) => (
              <ProgramCard key={p.href} {...p} isAr={isAr} />
            ))}
          </div>

        </div>
      </section>

      {/* ── Beige marquee bar (SEAMLESS INFINITE LOOP) ───────────────── */}
      <div
        className="marquee-viewport"
        style={{ backgroundColor: "#C2B9A1", padding: "1.5rem 0" }}
      >
        <div className="marquee-track-programs">
          {/* COPY A */}
          {items.map((item, i) => (
            <span
              key={`a-${i}`}
              className={item === "•" ? "marquee-programs-dot" : "marquee-programs-item"}
            >
              {item}
            </span>
          ))}
          {/* COPY B */}
          {items.map((item, i) => (
            <span
              key={`b-${i}`}
              className={item === "•" ? "marquee-programs-dot" : "marquee-programs-item"}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

// ── Single card ────────────────────────────────────────────────────────────
function ProgramCard({
  title,
  href,
  badge,
  icon,
  isAr,
}: {
  title: string;
  href: string;
  badge: string | null;
  icon: string;
  isAr: boolean;
}) {
  return (
    <a
      href={href}
      className="why-card group relative bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center justify-center gap-4 text-center hover:bg-[#a5fe3d] hover:shadow-lg transition-all duration-300 aspect-square"
    >
      {badge && (
        <span
          className="absolute top-3 right-3 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider"
          style={{ backgroundColor: "#E5E2D9", color: "#1A1A1A" }}
        >
          {badge}
        </span>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={icon}
        alt={title}
        width={48}
        height={48}
        className="card-icon w-12 h-12 object-contain transition-all duration-300 group-hover:scale-110"
        style={{ filter: "brightness(0) opacity(0.6)" }}
      />
      <h4
        className="font-[Shubbak] font-bold text-sm leading-snug"
        style={{ color: "#1A1A1A" }}
      >
        {title}
      </h4>
    </a>
  );
}
