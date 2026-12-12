"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const content = {
  ar: {
    links: [
      { href: "/",           label: "الرئيسية" },
      { href: "/story",      label: "قصتنا" },
      { href: "/first-team", label: "الفريق الأول" },
      { href: "/magazine",   label: "المجلة" },
      { href: "/faq",        label: "الأسئلة الشائعة" },
      { href: "/contact-us", label: "تواصل معنا" },
    ],
    langSwitch: { href: "/en", label: "English", showFlag: true },
    cta: { href: "#join-panel", label: "انضم لنادي مدى" },
    arrowRotate: "rotate-[40deg]",
    darkHeroPages: ["/"],
    menuLabel: "القائمة",
  },
  en: {
    links: [
      { href: "/en",             label: "Home" },
      { href: "/en/story",       label: "Story" },
      { href: "/en/team",        label: "Squad" },
      { href: "/en/magazine",    label: "Magazine" },
      { href: "/en/faq",         label: "FAQ" },
      { href: "/en/contact-us",  label: "Contact Us" },
    ],
    langSwitch: { href: "/", label: "العربية", showFlag: false },
    cta: { href: "/en/contact-us", label: "Join Mda Club" },
    arrowRotate: "rotate-[-40deg]",
    darkHeroPages: ["/en"],
    menuLabel: "Menu",
  },
} as const;

export function Navbar({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const { links, langSwitch, cta, arrowRotate, darkHeroPages, menuLabel } = content[lang];

  const pathname              = usePathname();
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasDarkHero   = (darkHeroPages as readonly string[]).includes(pathname);
  const isTransparent = hasDarkHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isTransparent ? "bg-transparent" : "bg-white shadow-sm",
      )}
    >
      {/* Desktop bar */}
      <div
        className={cn(
          "flex items-center justify-between px-11 py-[22px] border-b transition-colors duration-300",
          isTransparent ? "border-white/35" : "border-black/10",
        )}
      >
        {/* Logo */}
        <Link href={lang === "ar" ? "/" : "/en"} className="shrink-0">
          <Image
            src="/wp/wp-content/uploads/2024/02/mda-football-logo.png"
            alt="MDA FOOTBALL CLUB"
            width={48}
            height={48}
            className="h-10 w-auto"
            priority
          />
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "px-[30px] py-[5px] font-[Shubbak] text-sm transition-colors duration-300",
                isTransparent
                  ? "text-white hover:text-white/70"
                  : "text-[#0C0C0F] hover:text-[#2A8754]",
                pathname === l.href && !isTransparent && "text-[#2A8754] font-bold",
              )}
            >
              {l.label}
            </Link>
          ))}

          {/* Language switcher */}
          <Link
            href={langSwitch.href}
            className={cn(
              "flex items-center gap-1.5 px-[30px] py-[5px] text-sm transition-colors duration-300",
              isTransparent
                ? "text-white hover:text-white/70"
                : "text-[#0C0C0F] hover:text-[#2A8754]",
            )}
          >
            {langSwitch.showFlag && (
              <Image
                src="/wp/wp-content/plugins/sitepress-multilingual-cms/res/flags/en.svg"
                alt="English"
                width={18}
                height={12}
                className="shrink-0"
              />
            )}
            <span>{langSwitch.label}</span>
          </Link>

          {/* WhatsApp link */}
          <a
            href="https://wa.me/201234567890"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className={cn(
              "px-[15px] py-[5px] transition-colors duration-300",
              isTransparent
                ? "text-white hover:text-[#a5fe3d]"
                : "text-[#0C0C0F] hover:text-[#a5fe3d]",
            )}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
          </a>
        </nav>

        {/* CTA button */}
        <Link
          href={cta.href}
          className={cn(
            "hidden md:inline-flex items-center gap-3 font-[Shubbak] text-sm font-bold px-5 py-2.5 rounded-full border transition-colors duration-300",
            "bg-white text-[#2A8754] border-white hover:bg-[#a5fe3d] hover:text-[#0C0C0F] hover:border-[#a5fe3d]",
          )}
        >
          <span>{cta.label}</span>
          <span
            className={cn(
              "w-[22px] h-[22px] rounded-full flex items-center justify-center transition-colors duration-300",
              arrowRotate,
              "bg-[#2A8754]",
            )}
          >
            <svg
              className="w-3 h-3 stroke-white fill-none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </Link>

        {/* Mobile burger */}
        <button
          className={cn(
            "md:hidden p-2 transition-colors duration-300",
            isTransparent ? "text-white" : "text-[#0C0C0F]",
          )}
          onClick={() => setOpen(!open)}
          aria-label={menuLabel}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-b border-black/10 px-6 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "font-[Shubbak] text-base py-2 border-b border-black/10 text-[#0C0C0F] hover:text-[#2A8754] transition-colors",
                pathname === l.href && "text-[#2A8754] font-bold",
              )}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={langSwitch.href}
            className="font-[Shubbak] text-base py-2 text-[#0C0C0F] hover:text-[#2A8754] transition-colors"
            onClick={() => setOpen(false)}
          >
            {langSwitch.label}
          </Link>
          <Link
            href={cta.href}
            className="mt-2 text-center bg-[#2A8754] text-white font-[Shubbak] font-bold py-3 rounded-full hover:bg-[#0C0C0F] transition-colors"
            onClick={() => setOpen(false)}
          >
            {cta.label}
          </Link>
        </div>
      )}
    </header>
  );
}
