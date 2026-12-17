export function MagazineHeroNew() {
  return (
    <section className="relative bg-[#FAFAFA] pt-36 pb-20 px-6 overflow-hidden">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(#0C0C0F 1px, transparent 1px), linear-gradient(90deg, #0C0C0F 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Right side - Title */}
          <div>
            <div className="inline-block mb-6">
              <span className="text-[#2d8a4e] font-[Shubbak] text-sm font-bold uppercase tracking-wider">
                [ المجلة ]
              </span>
            </div>
            <h1 className="font-[Shubbak] font-black leading-[0.9]">
              <span className="text-[#0C0C0F] text-7xl md:text-8xl block">مجلة</span>
              <span className="text-[#c9c5b2] text-7xl md:text-8xl block mt-2">مدى</span>
            </h1>
          </div>

          {/* Left side - Description */}
          <div className="md:self-end">
            <p className="font-[Shubbak] text-[#6B7280] text-lg md:text-xl leading-relaxed">
              خليك على اطلاع بآخر أخبار المداويا، اكتشف خطط التدريب، واحصل على نصائح قيّمة من أفضل المدربين.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
