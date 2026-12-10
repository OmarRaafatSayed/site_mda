"use client";

import { useState } from "react";

export function AiEn() {
  return (
    <section id="askme" className="bg-[#0E0E29] py-24 px-6 md:px-11">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
        <h2 className="font-[Shubbak] font-black text-4xl md:text-5xl text-white leading-tight">
          Rex
          <br />
          <span className="text-[#AFFE3D]">The Genius</span>
          <br />
          AI Assistant
        </h2>
        <p className="font-[Shubbak] text-white/60 text-sm">
          Know your football or not — ask Rex the Genius!
        </p>

        <AskForm />
      </div>
    </section>
  );
}

function AskForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p className="font-[Shubbak] text-[#AFFE3D] text-sm mt-4">
        Great question! Rex is thinking...
      </p>
    );
  }

  return (
    <form
      className="w-full flex gap-0 mt-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <input
        type="text"
        placeholder="Ask me!"
        className="flex-1 bg-white/10 border border-white/20 text-white font-[Shubbak] text-sm px-4 py-3 rounded-l-lg focus:outline-none focus:border-[#AFFE3D] transition-colors placeholder:text-white/40"
      />
      <button
        type="submit"
        className="bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm px-6 py-3 rounded-r-lg hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
      >
        Shoot
      </button>
    </form>
  );
}
