const arRow1 = ["#مداوي", "•", "#نادي كرة القدم", "•", "#ملناش آخر", "•", "#مداوي", "•", "#نادي كرة القدم", "•", "#ملناش آخر", "•"];
const arRow2 = ["#انضباط", "•", "#تحدي", "•", "#الحرفنة", "•", "#نادي مدى لكرة القدم", "•", "#ملناش آخر", "•", "#انضباط", "•", "#تحدي", "•", "#الحرفنة", "•", "#نادي مدى لكرة القدم", "•", "#ملناش آخر", "•"];

const enRow1 = ["#MDAWYA", "•", "#FOOTBALL CLUB", "•", "#WON'T STOP", "•", "#MDAWYA", "•", "#FOOTBALL CLUB", "•", "#WON'T STOP", "•"];
const enRow2 = ["#DISCIPLINE", "•", "#CHALLENGE", "•", "#SKILLFULNESS", "•", "#MDA FOOTBALL CLUB", "•", "#WON'T STOP", "•", "#DISCIPLINE", "•", "#CHALLENGE", "•", "#SKILLFULNESS", "•"];

export function MarqueeBanner({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const row1 = lang === "ar" ? arRow1 : enRow1;
  const row2 = lang === "ar" ? arRow2 : enRow2;

  return (
    /* Outer wrapper clips both strips — no page-level overflow */
    <div className="w-full overflow-hidden">

      {/* ── Strip 1: beige-olive, slightly angled, RTL scroll ── */}
      <div
        className="overflow-hidden py-6"
        style={{
          backgroundColor: "#C2B9A1",
          transform: "rotate(-2deg) scaleX(1.05)",
          marginBlock: "6px",
        }}
      >
        <div className="flex gap-16 whitespace-nowrap flex-nowrap w-max animate-marquee-rtl items-center">
          {[...row1, ...row1].map((item, i) => (
            <span
              key={i}
              className="font-[Shubbak] font-black text-xl md:text-2xl select-none"
              style={{ color: item === "•" ? "#7A6E5A" : "#1A1A1A" }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Strip 2: black, slightly angled opposite, LTR scroll ── */}
      <div
        className="overflow-hidden py-6"
        style={{
          backgroundColor: "#0C0C0F",
          transform: "rotate(2deg) scaleX(1.05)",
          marginBlock: "6px",
        }}
      >
        <div className="flex gap-16 whitespace-nowrap flex-nowrap w-max animate-marquee-ltr items-center">
          {[...row2, ...row2].map((item, i) => (
            <span
              key={i}
              className="font-[Shubbak] font-black text-xl md:text-2xl select-none"
              style={{ color: item === "•" ? "#3A3A3A" : "#FFFFFF" }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}
