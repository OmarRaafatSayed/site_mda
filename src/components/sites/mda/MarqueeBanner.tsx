const arRow1 = ["#مداوي", "•", "#نادي كرة القدم", "•", "#ملناش آخر", "•"];
const arRow2 = ["#انضباط", "•", "#تحدي", "•", "#الحرفنة", "•", "#نادي مدى لكرة القدم", "•", "#ملناش آخر", "•"];

const enRow1 = ["#MDAWYA", "•", "#FOOTBALL CLUB", "•", "#WON'T STOP", "•"];
const enRow2 = ["#DISCIPLINE", "•", "#CHALLENGE", "•", "#SKILLFULNESS", "•", "#MDA FOOTBALL CLUB", "•", "#WON'T STOP", "•"];

export function MarqueeBanner({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const row1 = lang === "ar" ? arRow1 : enRow1;
  const row2 = lang === "ar" ? arRow2 : enRow2;

  return (
    <div className="w-full overflow-hidden">
      {/* ── Strip 1: beige-olive, slightly angled, RTL scroll ── */}
      <div
        className="marquee-viewport"
        style={{
          backgroundColor: "#C2B9A1",
          transform: "rotate(-2deg) scaleX(1.05)",
          marginBlock: "6px",
          padding: "1.5rem 0",
        }}
      >
        <div className="marquee-track-banner">
          {/* COPY A */}
          {row1.map((item, i) => (
            <span
              key={`a-${i}`}
              className={item === "•" ? "marquee-banner-dot" : "marquee-banner-item"}
            >
              {item}
            </span>
          ))}
          {/* COPY B */}
          {row1.map((item, i) => (
            <span
              key={`b-${i}`}
              className={item === "•" ? "marquee-banner-dot" : "marquee-banner-item"}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Strip 2: black, slightly angled opposite, LTR scroll ── */}
      <div
        className="marquee-viewport"
        style={{
          backgroundColor: "#0C0C0F",
          transform: "rotate(2deg) scaleX(1.05)",
          marginBlock: "6px",
          padding: "1.5rem 0",
        }}
      >
        <div className="marquee-track-banner-ltr">
          {/* COPY A */}
          {row2.map((item, i) => (
            <span
              key={`a-${i}`}
              className={item === "•" ? "marquee-banner-dot-white" : "marquee-banner-item-white"}
            >
              {item}
            </span>
          ))}
          {/* COPY B */}
          {row2.map((item, i) => (
            <span
              key={`b-${i}`}
              className={item === "•" ? "marquee-banner-dot-white" : "marquee-banner-item-white"}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
