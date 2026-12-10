export function TeamHero() {
  return (
    <section
      className="relative min-h-[50vh] flex items-end overflow-hidden"
      style={{
        backgroundImage: `url("/wp/wp-content/uploads/2025/06/Ar-pattern-3.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/70 to-[#0C0C0F]/30" />
      <div className="relative z-10 px-6 md:px-11 pb-16 pt-36">
        <h1 className="font-[Shubbak] font-black text-5xl md:text-7xl text-white leading-tight">
          الفريق
          <br />
          <span className="text-[#AFFE3D]">الأول</span>
        </h1>
      </div>
    </section>
  );
}
