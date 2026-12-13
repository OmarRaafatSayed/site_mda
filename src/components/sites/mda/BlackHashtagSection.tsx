const hashtags = [
  "#تدريب كرة القدم",
  "•",
  "#التحليك الاستشفائي",
  "•",
  "#العلاج الطبيعي",
  "•",
  "#Fitness Training",
  "•",
];

export function BlackHashtagSection() {
  return (
    <section className="bg-[#0a0a0a] py-20 marquee-viewport">
      <div className="marquee-track">
        {/* COPY A */}
        {hashtags.map((item, i) => (
          <span
            key={`a-${i}`}
            className={item === "•" ? "marquee-dot" : "marquee-item"}
          >
            {item}
          </span>
        ))}
        {/* COPY B */}
        {hashtags.map((item, i) => (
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
