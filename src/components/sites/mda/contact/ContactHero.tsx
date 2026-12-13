export function ContactHero() {
  return (
    <section
      className="relative min-h-[60vh] flex items-end overflow-hidden"
      style={{
        backgroundImage: `url("/wp/wp-content/uploads/2024/11/rex-football-club-playground.jpeg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/75 to-[#0C0C0F]/30" />

      <div className="relative z-10 px-6 md:px-10 lg:px-16 pb-12 pt-28 md:pb-16 md:pt-36 max-w-5xl mx-auto">
        <span className="text-white/50 font-[Shubbak] text-sm tracking-widest">
          [ تواصل معنا ]
        </span>
        <h1 className="mt-4 font-[Shubbak] font-black text-4xl md:text-6xl text-white leading-tight">
          عندك أسئلة؟
          <br />
          <span className="text-[#AFFE3D]">يلا نتكلم كورة!</span>
        </h1>
        <p className="mt-6 font-[Shubbak] text-white/60 text-sm md:text-base leading-relaxed max-w-xl">
          في نادي مدى لكرة القدم، نحن ملتزمون بالتواصل مع مجتمعنا ومشجعينا ولاعبينا وشركائنا.
          سواء كنت مهتمًا بالانضمام إلى النادي أو دعم فريقنا أو كنت ترغب ببساطة في معرفة
          المزيد عنا، فنحن هنا لمساعدتك.
        </p>
      </div>
    </section>
  );
}
