const row1 = ["#الانضباط", ".", "#اللياقة الأخلاقية", ".", "#تحدي", ".", "#الانضباط", ".", "#اللياقة الأخلاقية", ".", "#تحدي", "."];
const row2 = ["#اكاديمية ريكس لكرة القدم", ".", "#لا تتوقف", ".", "#الانضباط", ".", "#الدعم", ".", "#الاحترافية", ".", "#اكاديمية ريكس لكرة القدم", "."];

function Row({ tags, reverse = false, rotate = 0 }: { tags: string[]; reverse?: boolean; rotate?: number }) {
  const doubled = [...tags, ...tags];
  return (
    <div className="overflow-hidden py-3" style={{ transform: `rotate(${rotate}deg)` }}>
      <div className={`flex gap-6 whitespace-nowrap w-max ${reverse ? "animate-marquee-ltr" : "animate-marquee-rtl"}`}>
        {doubled.map((tag, i) => (
          <span
            key={i}
            className={`font-[Shubbak] font-black text-sm ${tag === "." ? "text-[#2A8754]" : "text-white"}`}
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
