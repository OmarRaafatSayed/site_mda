"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  title: string;
  items: FaqItem[];
  dark?: boolean;
}

function AccordionItem({ item, dark, open, onToggle }: {
  item: FaqItem;
  dark: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const borderColor = dark ? "border-white/15" : "border-black/10";
  const titleColor  = dark ? "text-white"   : "text-[#0C0C0F]";
  const textColor  = dark ? "text-white/60" : "text-[#0C0C0F]/60";

  return (
    <div className={`${borderColor} border-b`}>
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 py-5 text-start cursor-pointer"
      >
        <span className={`font-[Shubbak] font-bold text-base md:text-lg ${titleColor}`}>
          {item.q}
        </span>
        <span
          className={cn(
            "shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300",
            dark
              ? "border-white/30 text-white"
              : "border-black/20 text-[#0C0C0F]",
            open && "rotate-45 border-[#2A8754] text-[#2A8754]",
          )}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
            <path strokeLinecap="round" d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className={`font-[Shubbak] text-sm ${textColor} leading-relaxed pb-6 pe-12`}>
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion({ title, items, dark = false }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const bg         = dark ? "bg-[#0C0C0F]" : "bg-[#F5F5F5]";
  const titleColor = dark ? "text-white"   : "text-[#0C0C0F]";
  const lineColor  = dark ? "bg-[#2A8754]" : "bg-[#2A8754]";

  return (
    <section className={`${bg} py-16 px-6 md:px-11`}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <span className={`w-10 h-1 ${lineColor} rounded-full`} />
          <h2 className={`font-[Shubbak] font-black text-2xl md:text-3xl ${titleColor}`}>
            {title}
          </h2>
        </div>

        <div>
          {items.map((item, i) => (
            <AccordionItem
              key={i}
              item={item}
              dark={dark}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
