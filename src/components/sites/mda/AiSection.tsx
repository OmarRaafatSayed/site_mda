"use client";

export function AiSection() {
  return (
    <section
      id="askme"
      className="bg-[#0E0E29] py-24 px-6 md:px-11"
    >
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
        <h2 className="font-[Shubbak] font-black text-4xl md:text-5xl text-white leading-tight">
          مساعد ريكس
          <br />
          <span className="text-[#AFFE3D]">العبقري</span>
          <br />
          بالذكاء الاصطناعي
        </h2>
        <p className="font-[Shubbak] text-white/60 text-sm">
          ليك في الكورة أو ملكش اسأل العبقري ريكس!
        </p>

        {/* Ask input */}
        <form className="w-full flex gap-0 mt-4" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="اسألني!"
            className="flex-1 bg-white/10 border border-white/20 text-white font-[Shubbak] text-sm px-4 py-3 rounded-r-lg focus:outline-none focus:border-[#AFFE3D] transition-colors placeholder:text-white/40"
          />
          <button
            type="submit"
            className="bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm px-6 py-3 rounded-l-lg hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
          >
            شوط
          </button>
        </form>
      </div>
    </section>
  );
}
