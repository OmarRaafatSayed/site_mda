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
  // Duplicate 4 times for seamless infinite loop
  const repeated = [...Array(4)].flatMap(() => hashtags);

  return (
    <section className="bg-[#0a0a0a] py-20 overflow-hidden">
      <div className="flex gap-10 whitespace-nowrap animate-marquee-rtl-seamless items-center">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-[Shubbak] font-black flex-shrink-0"
            style={{
              color: item === "•" ? "#fff" : "#c8ff00",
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
