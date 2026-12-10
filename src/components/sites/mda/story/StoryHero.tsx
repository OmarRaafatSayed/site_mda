export function StoryHero() {
  return (
    <section
      className="relative min-h-[70vh] flex items-end overflow-hidden"
      style={{
        backgroundImage: `url("/wp/wp-content/uploads/2024/02/young-boys-playing-soccer-game-junior-competition-sport-school-final-match-football-tournament-kids.webp")`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
      }}
    >
      {/* gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E29] via-[#0E0E29]/60 to-transparent" />

      <div className="relative z-10 px-6 md:px-11 pb-20 pt-40 max-w-4xl">
        <span className="text-white/50 font-[Shubbak] text-sm tracking-widest">
          [ قصتنا ]
        </span>
        <h1 className="mt-4 font-[Shubbak] font-black text-5xl md:text-7xl text-white leading-tight">
          من الصفر،
          <br />
          <span className="text-[#AFFE3D]">بنبني إمبراطورية!</span>
        </h1>
      </div>
    </section>
  );
}
