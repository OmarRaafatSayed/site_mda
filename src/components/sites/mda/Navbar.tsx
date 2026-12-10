"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/",           label: "الرئيسية" },
  { href: "/story",      label: "قصتنا" },
  { href: "/first-team", label: "الفريق الأول" },
  { href: "/magazine",   label: "المجلة" },
  { href: "/faq",        label: "الأسئلة الشائعة" },
  { href: "/contact-us", label: "تواصل معنا" },
];

// الصفحات اللي فيها Hero داكن — الـ navbar بتبدأ شفافة عليها
const DARK_HERO_PAGES = ["/"];

export function Navbar() {
  const pathname  = usePathname();
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasDarkHero = DARK_HERO_PAGES.includes(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    // set initial state immediately
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // شفاف: على الـ homepage قبل الـ scroll
  const isTransparent = hasDarkHero && !scrolled;

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isTransparent
          ? "bg-transparent"
          : "bg-white shadow-sm",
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
        <Link href="/" className="shrink-0">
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
          {navLinks.map((l) => (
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
            href="/en"
            className={cn(
              "flex items-center gap-1.5 px-[30px] py-[5px] text-sm transition-colors duration-300",
              isTransparent
                ? "text-white hover:text-white/70"
                : "text-[#0C0C0F] hover:text-[#2A8754]",
            )}
          >
            <Image
              src="/wp/wp-content/plugins/sitepress-multilingual-cms/res/flags/en.svg"
              alt="English"
              width={18}
              height={12}
              className="shrink-0"
            />
            <span>English</span>
          </Link>
        </nav>

        {/* CTA button */}
        <Link
          href="#join-panel"
          className={cn(
            "hidden md:inline-flex items-center gap-3 font-[Shubbak] text-sm font-bold px-5 py-2.5 rounded-full border transition-colors duration-300",
            isTransparent
              ? "bg-white text-[#0C0C0F] border-white hover:bg-[#2A8754] hover:text-white hover:border-[#2A8754]"
              : "bg-[#0C0C0F] text-white border-[#0C0C0F] hover:bg-[#2A8754] hover:border-[#2A8754]",
          )}
        >
          <span>انضم لنادي مدى</span>
          <span
            className={cn(
              "w-[22px] h-[22px] rounded-full flex items-center justify-center rotate-[40deg] transition-colors duration-300",
              isTransparent ? "bg-[#2A8754]" : "bg-white",
            )}
          >
            <svg
              className={cn(
                "w-3 h-3",
                isTransparent ? "stroke-white fill-none" : "stroke-[#0C0C0F] fill-none",
              )}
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
          aria-label="القائمة"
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
          {navLinks.map((l) => (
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
            href="#join-panel"
            className="mt-2 text-center bg-[#2A8754] text-white font-[Shubbak] font-bold py-3 rounded-full hover:bg-[#0C0C0F] transition-colors"
            onClick={() => setOpen(false)}
          >
            انضم لنادي مدى
          </Link>
        </div>
      )}
    </header>
  );
}
