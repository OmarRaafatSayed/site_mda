import Link from "next/link";

export function DisciplineSection() {
  return (
    <section
      className="relative py-24 px-6 md:px-11 overflow-hidden"
      style={{
        backgroundImage: `url("/wp/wp-content/uploads/2024/11/rex-football-club-playground.jpeg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-[#0C0C0F]/80" />
      <div className="relative z-10 max-w-2xl">
        <h3 className="font-[Shubbak] font-black text-3xl md:text-4xl text-white leading-tight mb-4">
          بإنضباطك، تقدر تغير اللعبة كلها.
        </h3>
        <p className="font-[Shubbak] text-white/70 text-base mb-8">
          انطلق في رحلة تحول شيقة من خلال عالم مدى لكرة القدم.
        </p>
        <Link
          href="https://www.youtube.com/watch?v=Yp4k6eSGgWw&ab_channel=ADFootballTrainingVideos"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 text-white font-[Shubbak] font-bold text-sm hover:text-[#AFFE3D] transition-colors"
        >
          <span>شاهد تدريباتنا</span>
          <span className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center hover:border-[#AFFE3D] transition-colors">
            <svg viewBox="0 0 448 512" className="w-3 h-3 fill-current ms-0.5">
              <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
