interface Player {
  number: number;
  name: string;
  role: string;
}

interface TeamSectionProps {
  title: string;
  players: Player[];
  dark?: boolean;
}

function PlayerPlaceholder({ number }: { number: number }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-end bg-gradient-to-b from-[#2A8754]/20 to-[#0C0C0F]/60">
      {/* Silhouette shape */}
      <div className="relative mb-2 opacity-30">
        {/* Head */}
        <div className="w-14 h-14 rounded-full bg-[#BEB9A5] mx-auto mb-1" />
        {/* Body */}
        <div className="w-20 h-24 rounded-t-3xl bg-[#BEB9A5] mx-auto" />
      </div>
      {/* Number watermark */}
      <span className="absolute top-4 start-4 font-[Shubbak] font-black text-5xl text-white/10 select-none">
        {number}
      </span>
    </div>
  );
}

export function TeamSection({ title, players, dark = false }: TeamSectionProps) {
  const bg = dark ? "bg-[#0C0C0F]" : "bg-[#F5F5F5]";
  const titleColor = dark ? "text-white" : "text-[#0C0C0F]";
  const cardBg = dark ? "bg-[#1a1a1a]" : "bg-white";

  return (
    <section className={`${bg} py-16 px-6 md:px-11`}>
      <div className="max-w-7xl mx-auto">
        <h2 className={`font-[Shubbak] font-black text-3xl md:text-4xl ${titleColor} mb-10`}>
          {title}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {players.map((p) => (
            <div
              key={`${p.number}-${p.name}`}
              className={`${cardBg} rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:scale-[1.03] transition-all duration-300 cursor-pointer`}
            >
              {/* Image area */}
              <div className="relative h-[200px] bg-[#111] overflow-hidden">
                <PlayerPlaceholder number={p.number} />
              </div>

              {/* Info */}
              <div className="bg-[#0C0C0F] px-3 py-3 text-center">
                <h3 className="font-[Shubbak] font-semibold text-white text-sm flex items-center justify-center gap-2">
                  <span className="font-black text-lg text-white">{p.number}</span>
                  {p.name}
                </h3>
                <p className="font-[Shubbak] text-[#BEB9A5] text-xs mt-0.5">{p.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
