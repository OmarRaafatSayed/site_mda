export function FAQHero() {
  return (
    <section
      className="relative min-h-[50vh] flex items-end overflow-hidden"
      style={{
        backgroundImage: 'url("/wp/wp-content/uploads/2023/09/IMG_7013-scaled.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/75 to-[#0C0C0F]/30" />
      
      <div className="relative z-10 px-6 md:px-11 pb-16 pt-36 max-w-4xl">
        <span className="text-white/50 font-[Shubbak] text-sm tracking-widest">
          [ الأسئلة الشائعة ]
        </span>
        <h1 className="mt-4 font-[Shubbak] font-black text-4xl md:text-6xl text-white leading-tight">
          إجابات على
          <br />
          <span className="text-[#AFFE3D]">أكثر الأسئلة شيوعا</span>
        </h1>
        <p className="mt-6 font-[Shubbak] text-white/70 text-sm md:text-base leading-relaxed max-w-2xl">
          هنا ستجد إجابات مفصلة على الأسئلة الأكثر شيوعا حول أكاديمية MDA.
        </p>
      </div>
    </section>
  );
}
