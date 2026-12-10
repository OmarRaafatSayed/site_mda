"use client";

import { useState } from "react";
import Link from "next/link";

const subjects = [
  "تسجيل",
  "حجز ميعاد",
  "تدريب خاص",
  "المصاريف",
  "سبب اخر",
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="bg-[#F5F5F5] py-24 px-6 md:px-11">
      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-12 items-center">

        {/* Player decoration */}
        <div
          className="hidden md:block md:col-span-2 h-80"
          style={{
            backgroundImage: `url("/wp/wp-content/uploads/2025/01/football-player-rixawy-prim.svg")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "contain",
          }}
        />

        {/* Form */}
        <div className="md:col-span-3 bg-[#0C0C0F] rounded-3xl p-8 md:p-10">
          {sent ? (
            <div className="text-center py-12 flex flex-col gap-4">
              <span className="text-[#AFFE3D] text-5xl">⚽</span>
              <h3 className="font-[Shubbak] font-black text-2xl text-white">
                تم إرسال رسالتك!
              </h3>
              <p className="font-[Shubbak] text-white/60 text-sm">
                هنرد عليك في أقرب وقت. شكراً لتواصلك مع نادي مدى.
              </p>
            </div>
          ) : (
            <>
              <h2 className="font-[Shubbak] font-black text-2xl md:text-3xl text-white mb-2">
                أرسل رسالة
              </h2>
              <p className="font-[Shubbak] text-white/50 text-sm mb-8">
                اتصل بنا — هل لديك أسئلة؟ اقتراحات؟ نحن هنا من أجلك.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col sm:flex-row gap-5">
                  <input
                    type="text"
                    required
                    placeholder="ما هو اسمك؟"
                    className="flex-1 bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2.5 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
                  />
                  <input
                    type="email"
                    required
                    placeholder="البريد اللإلكتروني"
                    className="flex-1 bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2.5 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
                  />
                </div>

                <select
                  required
                  defaultValue=""
                  className="bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2.5 outline-none focus:border-[#2A8754] transition-colors [&>option]:text-black"
                >
                  <option value="" disabled>
                    اختر سبب التواصل
                  </option>
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <textarea
                  required
                  rows={5}
                  placeholder="هل لديك شيء لتقوله؟ كلنا آذان صاغية في مدى!"
                  className="bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2.5 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors resize-none"
                />

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 accent-[#2A8754] w-4 h-4 shrink-0"
                  />
                  <span className="font-[Shubbak] text-white/60 text-xs leading-relaxed">
                    أؤكد أنني أوافق على{" "}
                    <Link href="/terms-conditions" target="_blank" className="text-[#BEB9A5] hover:text-[#AFFE3D] transition-colors">
                      شروط الخدمة
                    </Link>{" "}
                    و{" "}
                    <Link href="/privacy-policy" target="_blank" className="text-[#BEB9A5] hover:text-[#AFFE3D] transition-colors">
                      سياسة الخصوصية
                    </Link>
                  </span>
                </label>

                <button
                  type="submit"
                  className="mt-2 bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm py-3.5 rounded-full hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
                >
                  ابدأ المحادثة
                </button>
              </form>
            </>
          )}
        </div>

      </div>
    </section>
  );
}
