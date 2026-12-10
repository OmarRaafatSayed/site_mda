export function FaqHero() {
  return (
    <section
      className="relative min-h-[45vh] flex items-end overflow-hidden"
      style={{
        backgroundImage: `url("/wp/wp-content/uploads/2024/11/rex-football-club-tote-bag.jpeg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/70 to-[#0C0C0F]/30" />
      <div className="relative z-10 px-6 md:px-11 pb-14 pt-36">
        <h1 className="font-[Shubbak] font-black text-4xl md:text-6xl text-white leading-tight max-w-3xl">
          الأسئلة الشائعة
          <br />
          <span className="text-[#AFFE3D]">حول ريكس</span>
        </h1>
      </div>
    </section>
  );
}
