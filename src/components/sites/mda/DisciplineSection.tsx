const content = {
  ar: {
    heading1: "بانضباطك , تقدر",
    heading2: "تغيّر اللعبة كلها.",
    body: "انطلق في رحلة تحول شيقه من خلال عالم مدني لكرة القدم.",
    cta: "شاهد تدريباتنا",
  },
  en: {
    heading1: "With discipline, you can",
    heading2: "transform your game and life.",
    body: "Embark on a fascinating transformation journey through the MDA football world.",
    cta: "Watch our training",
  },
} as const;

const marqueeBeigeItems = ["#ملناش آخر", "•", "#نادي كرة القدم", "•", "#مداوي"];
const marqueeBlackItems = ["#الحرفنة", "•", "#نادي مدني لكرة القدم", "•", "#انضباط", "•", "#تحدّي"];

export function DisciplineSection({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const { heading1, heading2, body, cta } = content[lang];

  return (
    <>
      {/* Video Card Section */}
      <section className="bg-[#F7F7F7] py-16 md:py-20 px-6 md:px-10 lg:px-16">
        <div
          className="relative max-w-5xl lg:max-w-6xl mx-auto rounded-3xl overflow-hidden"
          style={{ minHeight: "520px", maxHeight: "620px" }}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `url("/wp/wp-content/uploads/2024/11/rex-football-club-playground.jpeg")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          {/* Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to left, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0.15) 100%)",
            }}
          />

          {/* Content */}
          <div
            className="absolute top-1/2 right-6 md:right-10 lg:right-16 transform -translate-y-1/2 z-10 max-w-sm md:max-w-md lg:max-w-2xl"
            style={{
              textAlign: "right",
              direction: "rtl",
            }}
          >
            <h2 className="font-[Shubbak] font-black text-5xl md:text-6xl text-white leading-tight mb-4">
              {heading1}
              <br />
              {heading2}
            </h2>

            <p className="font-[Shubbak] text-white/90 text-base leading-relaxed mb-8">
              {body}
            </p>

            {/* Play Button */}
            <a
              href="https://www.youtube.com/watch?v=Yp4k6eSGgWw&ab_channel=ADFootballTrainingVideos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 text-white font-[Shubbak] font-bold text-base hover:text-[#AFFE3D] transition-colors"
            >
              <span>{cta}</span>
              <span className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center hover:border-[#AFFE3D] transition-colors shrink-0">
                <svg viewBox="0 0 448 512" className="w-4 h-4 fill-current">
                  <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* X-shaped Marquee Bands */}
      <div
        className="relative w-full overflow-hidden flex items-center justify-center"
        style={{ height: "260px" }}
      >
        {/* Band 1: Beige */}
        <div
          className="absolute marquee-viewport"
          style={{
            top: "50%",
            left: "-8%",
            width: "116%",
            padding: "1.25rem 0",
            backgroundColor: "#c9c5b2",
            transform: "translateY(-50%) translateY(-25px) rotate(-4deg)",
            transformOrigin: "center center",
            zIndex: 2,
          }}
        >
          <div className="marquee-track-discipline">
            {marqueeBeigeItems.map((item, i) => (
              <span
                key={`copyA-${i}`}
                className={item === "•" ? "marquee-discipline-dot" : "marquee-discipline-item"}
              >
                {item}
              </span>
            ))}
            {marqueeBeigeItems.map((item, i) => (
              <span
                key={`copyB-${i}`}
                className={item === "•" ? "marquee-discipline-dot" : "marquee-discipline-item"}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Band 2: Black */}
        <div
          className="absolute marquee-viewport"
          style={{
            top: "50%",
            left: "-8%",
            width: "116%",
            padding: "1.25rem 0",
            backgroundColor: "#0a0a0a",
            transform: "translateY(-50%) translateY(25px) rotate(4deg)",
            transformOrigin: "center center",
            zIndex: 1,
          }}
        >
          <div className="marquee-track-discipline">
            {marqueeBlackItems.map((item, i) => (
              <span
                key={`copyA-${i}`}
                className={item === "•" ? "marquee-discipline-dot-white" : "marquee-discipline-item-white"}
              >
                {item}
              </span>
            ))}
            {marqueeBlackItems.map((item, i) => (
              <span
                key={`copyB-${i}`}
                className={item === "•" ? "marquee-discipline-dot-white" : "marquee-discipline-item-white"}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}