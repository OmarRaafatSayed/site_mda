"use client";

import { useState } from "react";

const content = {
  ar: {
    line1:       "مساعد ريكس",
    line2:       "العبقري",
    line3:       "بالذكاء الاصطناعي",
    subtitle:    "ليك في الكورة أو ملكش اسأل العبقري ريكس!",
    placeholder: "اسألني!",
    submit:      "شوط",
    sent:        "على فكرة! ريكس بيفكر...",
    inputSide:   "right",
  },
  en: {
    line1:       "Rex",
    line2:       "The Genius",
    line3:       "AI Assistant",
    subtitle:    "Know your football or not — ask Rex the Genius!",
    placeholder: "Ask me!",
    submit:      "Shoot",
    sent:        "Great question! Rex is thinking...",
    inputSide:   "left",
  },
} as const;

export function AiSection({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const c = content[lang];

  return (
    <section id="askme" className="bg-[#0E0E29] py-24 px-6 md:px-11">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
        <h2 className="font-[Shubbak] font-black text-4xl md:text-5xl text-white leading-tight">
          {c.line1}
          <br />
          <span className="text-[#AFFE3D]">{c.line2}</span>
          <br />
          {c.line3}
        </h2>
        <p className="font-[Shubbak] text-white/60 text-sm">{c.subtitle}</p>
        <AskForm placeholder={c.placeholder} submit={c.submit} sent={c.sent} side={c.inputSide} />
      </div>
    </section>
  );
}

function AskForm({
  placeholder,
  submit,
  sent,
  side,
}: {
  placeholder: string;
  submit: string;
  sent: string;
  side: "left" | "right";
}) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return <p className="font-[Shubbak] text-[#AFFE3D] text-sm mt-4">{sent}</p>;
  }

  return (
    <form
      className="w-full flex gap-0 mt-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <input
        type="text"
        placeholder={placeholder}
        className={`flex-1 bg-white/10 border border-white/20 text-white font-[Shubbak] text-sm px-4 py-3 ${
          side === "right" ? "rounded-r-lg" : "rounded-l-lg"
        } focus:outline-none focus:border-[#AFFE3D] transition-colors placeholder:text-white/40`}
      />
      <button
        type="submit"
        className={`bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm px-6 py-3 ${
          side === "right" ? "rounded-l-lg" : "rounded-r-lg"
        } hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors`}
      >
        {submit}
      </button>
    </form>
  );
}
