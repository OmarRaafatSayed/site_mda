export function ContactHeroEn() {
  return (
    <section
      className="relative min-h-[50vh] flex items-end overflow-hidden"
      style={{
        backgroundImage: 'url("/wp/wp-content/uploads/2024/11/rex-football-club-playground.jpeg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/75 to-[#0C0C0F]/30" />
      
      <div className="relative z-10 px-6 md:px-11 pb-16 pt-36 max-w-4xl">
        <span className="text-white/50 font-[Shubbak] text-sm tracking-widest">
          [ Contact Us ]
        </span>
        <h1 className="mt-4 font-[Shubbak] font-black text-4xl md:text-6xl text-white leading-tight">
          Got Questions?
          <br />
          <span className="text-[#AFFE3D]">Let's Talk Football!</span>
        </h1>
        <p className="mt-6 font-[Shubbak] text-white/70 text-sm md:text-base leading-relaxed max-w-2xl">
          At MDA Football Club, we're committed to connecting with our community, fans, players, and partners.
        </p>
      </div>
    </section>
  );
}
