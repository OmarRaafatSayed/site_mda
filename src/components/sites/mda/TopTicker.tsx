// Straight full-width ticker that sits directly above the hero.
// Beige background, bold dark text, small round dot separators.

const arItems = [
  "#ملناش آخر",
  "•",
  "#نادي كرة القدم",
  "•",
  "#مداوي",
  "•",
  "#ملناش آخر",
  "•",
  "#نادي كرة القدم",
  "•",
  "#مداوي",
  "•",
];

const enItems = [
  "#WON'T STOP",
  "•",
  "#FOOTBALL CLUB",
  "•",
  "#MDAWYA",
  "•",
  "#WON'T STOP",
  "•",
  "#FOOTBALL CLUB",
  "•",
  "#MDAWYA",
  "•",
];

export function TopTicker({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const items = lang === "ar" ? arItems : enItems;

  return (
    <div
      className="w-full overflow-hidden"
      style={{ backgroundColor: "#C1BAA1", height: "115px" }}
    >
      <div
        className="flex items-center h-full gap-10 whitespace-nowrap flex-nowrap w-max animate-marquee-rtl"
        dir="rtl"
      >
        {/* Quadruple the items so the loop is seamless even on wide screens */}
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-[Shubbak] font-black select-none"
            style={{
              fontSize: item === "•" ? "10px" : "22px",
              color: item === "•" ? "#7A6E5A" : "#1A1A1A",
              /* make dots visually round */
              lineHeight: 1,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
