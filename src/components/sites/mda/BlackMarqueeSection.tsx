const hashtags = {
  ar: ["#تدريب كرة القدم", "•", "#التحليك الاستشفائي", "•", "#العلاج الطبيعي"],
  en: ["#FOOTBALL TRAINING", "•", "#RECOVERY ANALYSIS", "•", "#PHYSICAL THERAPY"],
} as const;

export function BlackMarqueeSection({ lang = "ar" }: { lang?: "ar" | "en" }) {
  // Duplicate items 4 times for seamless infinite loop
  const items = hashtags[lang];
  const repeatedItems = [...Array(4)].flatMap(() => items);

  return (
    <section 
      className="overflow-hidden"
      style={{ 
        backgroundColor: "#0a0a0a",
        padding: "5rem 0"
      }}
    >
      <div className="flex gap-8 animate-marquee-rtl-seamless items-center">
        {repeatedItems.map((item, i) => (
          <span
            key={i}
            className="font-[Shubbak] font-black flex-shrink-0"
            style={{
              color: item === "•" ? "#ffffff" : "#c8ff00",
              fontSize: item === "•" ? "2rem" : "3.5rem",
              padding: item === "•" ? "0 1.5rem" : "0 2rem",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}