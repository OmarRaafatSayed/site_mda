const row1 = ["#الانضباط", ".", "#اللياقة الأخلاقية", ".", "#تحدي", "."];
const row2 = ["#اكاديمية ريكس لكرة القدم", ".", "#لا تتوقف", ".", "#الانضباط", ".", "#الدعم", ".", "#الاحترافية", "."];

function Row({ tags, reverse = false, rotate = 0 }: { tags: string[]; reverse?: boolean; rotate?: number }) {
  return (
    <div className="marquee-viewport py-3" style={{ transform: `rotate(${rotate}deg)` }}>
      <div className={reverse ? "marquee-track-story-ltr" : "marquee-track-story"}>
        {/* COPY A */}
        {tags.map((tag, i) => (
          <span
            key={`a-${i}`}
            className={tag === "." ? "marquee-story-dot" : "marquee-story-item"}
          >
            {tag}
          </span>
        ))}
        {/* COPY B */}
        {tags.map((tag, i) => (
          <span
            key={`b-${i}`}
            className={tag === "." ? "marquee-story-dot" : "marquee-story-item"}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function StoryMarquee() {
  return (
    <div className="bg-[#0C0C0F] py-6 overflow-hidden">
      <Row tags={row1} rotate={-6} />
      <Row tags={row2} reverse rotate={6} />
    </div>
  );
}
