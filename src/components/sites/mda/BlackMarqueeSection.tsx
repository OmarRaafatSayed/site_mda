const hashtags = {
  ar: ["#تدريب كرة القدم", "•", "#التحليك الاستشفائي", "•", "#العلاج الطبيعي"],
  en: ["#FOOTBALL TRAINING", "•", "#RECOVERY ANALYSIS", "•", "#PHYSICAL THERAPY"],
} as const;

export function BlackMarqueeSection({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const items = hashtags[lang];

  return (
    <section 
      className="marquee-viewport"
      style={{ 
        backgroundColor: "#0a0a0a",
        padding: "5rem 0"
      }}
    >
      <div className="marquee-track">
        {/* COPY A */}
        {items.map((item, i) => (
          <span
            key={`a-${i}`}
            className={item === "•" ? "marquee-dot" : "marquee-item"}
          >
            {item}
          </span>
        ))}
        {/* COPY B */}
        {items.map((item, i) => (
          <span
            key={`b-${i}`}
            className={item === "•" ? "marquee-dot" : "marquee-item"}
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}