import Link from "next/link";

export function FAQCTA() {
  return (
    <section className="bg-[#0C0C0F] py-20 px-6 md:px-11">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
        <h2 className="font-[Shubbak] font-black text-2xl md:text-3xl text-white leading-tight">
          لم تجد إجابة لسؤالك؟
        </h2>
        <p className="font-[Shubbak] text-white/60 text-sm leading-relaxed max-w-xl">
          تواصل معنا مباشرة وسيسعد فريقنا بالإجابة على جميع استفساراتك
        </p>
        <Link
          href="/contact-us"
          className="inline-flex items-center gap-3 bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm px-8 py-3.5 rounded-full hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
        >
          تواصل معنا
        </Link>
      </div>
    </section>
  );
}
