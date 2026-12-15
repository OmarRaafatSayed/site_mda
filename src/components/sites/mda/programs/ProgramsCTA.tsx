import Link from "next/link";

export function ProgramsCTA() {
  return (
    <section className="bg-[#0C0C0F] py-20 px-6 md:px-11">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
        <h2 className="font-[Shubbak] font-black text-2xl md:text-3xl text-white leading-tight">
          جاهز للانضمام؟
        </h2>
        <p className="font-[Shubbak] text-white/60 text-sm leading-relaxed max-w-xl">
          احجز حصة تجريبية مجانية وابدأ رحلتك نحو الاحتراف اليوم
        </p>
        <Link
          href="/contact-us"
          className="inline-flex items-center gap-3 bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm px-8 py-3.5 rounded-full hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
        >
          احجز حصة تجريبية مجانية
        </Link>
      </div>
    </section>
  );
}
