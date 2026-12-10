"use client";

import { useState } from "react";

export function MagazineNewsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent]   = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSent(true);
  }

  return (
    <section className="bg-[#0C0C0F] py-20 px-6 md:px-11">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
        <h2 className="font-[Shubbak] font-black text-3xl md:text-4xl text-white leading-tight">
          Subscribe to our daily{" "}
          <em className="not-italic text-[#AFFE3D]">newsletter.</em>
        </h2>

        {sent ? (
          <p className="font-[Shubbak] text-[#AFFE3D] text-sm">
            شكراً! هتوصلك أحدث الأخبار.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="w-full flex gap-0 max-w-md"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="بريدك الإلكتروني"
              className="flex-1 bg-white/10 border border-white/20 text-white font-[Shubbak] text-sm px-4 py-3 rounded-r-lg focus:outline-none focus:border-[#AFFE3D] transition-colors placeholder:text-white/40"
            />
            <button
              type="submit"
              className="bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm px-6 py-3 rounded-l-lg hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
            >
              اشترك
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
