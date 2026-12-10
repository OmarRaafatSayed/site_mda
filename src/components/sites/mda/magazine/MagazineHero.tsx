export function MagazineHero() {
  return (
    <section className="bg-[#0C0C0F] pt-36 pb-20 px-6 md:px-11 relative overflow-hidden">
      {/* Decorative player SVG */}
      <div
        className="absolute bottom-0 start-0 h-full w-1/3 opacity-10 pointer-events-none hidden md:block"
        style={{
          backgroundImage: `url("/wp/wp-content/uploads/2024/11/football-player-rixawy-prim.svg")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "bottom left",
          backgroundSize: "contain",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-8 items-end">
        {/* Title */}
        <div>
          <span className="text-white/40 font-[Shubbak] text-sm tracking-widest">
            [ المقالات ]
          </span>
          <h1 className="mt-4 font-[Shubbak] font-black text-5xl md:text-7xl text-white leading-tight">
            مجلة
            <br />
            <span className="text-[#AFFE3D]">ريكس</span>
          </h1>
        </div>

        {/* Description */}
        <p className="font-[Shubbak] text-white/60 text-base leading-relaxed max-w-sm md:self-end pb-2">
          خليك مُطلّع على أحدث اتجاهات كرة القدم، اكتشف روتين التدريب، واكتسب خبرة من المدربين الخبراء.
        </p>
      </div>
    </section>
  );
}
