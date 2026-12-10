const tagsRow1 = ["#انضباط", ".", "#الحرفنة", ".", "#تحدي", ".", "#انضباط", ".", "#الحرفنة", ".", "#تحدي", "."];
const tagsRow2 = ["#نادي مدى لكرة القدم", ".", "#ملناش آخر", ".", "#انضباط", ".", "#نادي مدى لكرة القدم", ".", "#ملناش آخر", ".", "#انضباط", "."];

interface MarqueeRowProps {
  tags: string[];
  reverse?: boolean;
  rotate?: number;
}

function MarqueeRow({ tags, reverse = false, rotate = 0 }: MarqueeRowProps) {
  const doubled = [...tags, ...tags];
  return (
    <div
      className="overflow-hidden py-3"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div
        className={`flex gap-6 whitespace-nowrap w-max ${
          reverse ? "animate-marquee-ltr" : "animate-marquee-rtl"
        }`}
      >
        {doubled.map((tag, i) => (
          <span
            key={i}
            className={`font-[Shubbak] font-black text-sm ${
              tag === "." ? "text-[#2A8754]" : "text-white"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function MarqueeBanner() {
  return (
    <div className="bg-[#0C0C0F] py-6 overflow-hidden">
      <MarqueeRow tags={tagsRow1} rotate={-6} />
      <MarqueeRow tags={tagsRow2} reverse rotate={6} />
    </div>
  );
}
