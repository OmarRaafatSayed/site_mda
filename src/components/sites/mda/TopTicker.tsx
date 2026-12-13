const arItems = [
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
];

export function TopTicker({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const items = lang === "ar" ? arItems : enItems;

  return (
    <div
      className="marquee-viewport"
      style={{ backgroundColor: "#C1BAA1", height: "115px" }}
    >
      <div className="marquee-track-ticker" dir="rtl">
        {/* COPY A */}
        {items.map((item, i) => (
          <span
            key={`a-${i}`}
            className={item === "•" ? "marquee-ticker-dot" : "marquee-ticker-item"}
          >
            {item}
          </span>
        ))}
        {/* COPY B */}
        {items.map((item, i) => (
          <span
            key={`b-${i}`}
            className={item === "•" ? "marquee-ticker-dot" : "marquee-ticker-item"}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
