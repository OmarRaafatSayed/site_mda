"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { User, LogOut, LayoutDashboard } from "lucide-react";
import { signOut } from "next-auth/react";

interface NavbarProps {
  lang?: "ar" | "en";
  variant?: "default" | "dashboard";
  user?: {
    name?: string | null;
    email?: string | null;
    accountType: "PLAYER" | "PARENT";
  } | null;
}

const content = {
  ar: {
    links: [
      { href: "/",           label: "الرئيسية" },
      { href: "/story",      label: "قصتنا" },
      { href: "/programs",   label: "البرامج" },
      { href: "/team",       label: "الفريق" },
      { href: "/magazine",   label: "المجلة" },
      { href: "/faq",        label: "الأسئلة الشائعة" },
      { href: "/contact-us", label: "تواصل معنا" },
    ],
    langSwitch: { href: "/en", label: "English", showFlag: true },
    cta: { href: "https://wa.me/201234567890", label: "انضم لنادي مدى" },
    arrowRotate: "rotate-[40deg]",
    darkHeroPages: ["/"],
    menuLabel: "القائمة",
    authMenu: { 
      label: "حسابي",
      loginBtn: { href: "/login", label: "تسجيل الدخول" },
      registerBtn: { href: "/register", label: "إنشاء حساب" },
    },
  },
  en: {
    links: [
      { href: "/en",             label: "Home" },
      { href: "/en/story",       label: "Story" },
      { href: "/en/programs",    label: "Programs" },
      { href: "/en/team",        label: "Team" },
      { href: "/en/magazine",    label: "Magazine" },
      { href: "/en/faq",         label: "FAQ" },
      { href: "/en/contact-us",  label: "Contact Us" },
    ],
    langSwitch: { href: "/", label: "العربية", showFlag: false },
    cta: { href: "/en/contact-us", label: "Join Mda Club" },
    arrowRotate: "rotate-[-40deg]",
    darkHeroPages: ["/en"],
    menuLabel: "Menu",
    authMenu: { 
      label: "My Account",
      loginBtn: { href: "/login", label: "Login" },
      registerBtn: { href: "/register", label: "Sign Up" },
    },
  },
} as const;

export function Navbar({ lang = "ar", variant = "default", user = null }: NavbarProps) {
  const { links, langSwitch, cta, arrowRotate, darkHeroPages, menuLabel, authMenu } = content[lang];

  const pathname              = usePathname();
  const [open, setOpen]       = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasDarkHero   = variant === "default" && (darkHeroPages as readonly string[]).includes(pathname);
  const isTransparent = hasDarkHero && !scrolled;
  
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300",
        isTransparent ? "bg-transparent" : "bg-white shadow-sm",
      )}
    >
      {/* Desktop bar */}
      <div
        className={cn(
          "w-full flex items-center justify-between px-6 sm:px-10 md:px-16 lg:px-24 py-[22px] border-b transition-colors duration-300",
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
        </nav>

        {/* Desktop buttons */}
        <div className="hidden md:flex items-center gap-3">
          {/* Show user menu if logged in and in dashboard variant */}
          {variant === "dashboard" && user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={cn(
                  "flex items-center gap-3 px-4 py-2 rounded-full transition-colors duration-300 border",
                  isTransparent
                    ? "border-white/40 hover:border-white/60"
                    : "border-[#2A8754] hover:bg-green-50"
                )}
              >
                <div className="w-8 h-8 rounded-full bg-[#2A8754] flex items-center justify-center text-white font-bold text-sm">
                  {user.name ? getInitials(user.name) : <User className="w-4 h-4" strokeWidth={2} />}
                </div>
                <div className="text-right">
                  <p className={cn(
                    "text-sm font-medium",
                    isTransparent ? "text-white" : "text-[#0C0C0F]"
                  )}>
                    {user.name || "مستخدم"}
                  </p>
                  <p className={cn(
                    "text-xs",
                    isTransparent ? "text-white/70" : "text-[#6b7280]"
                  )}>
                    {user.accountType === "PLAYER" ? "لاعب" : "ولي أمر"}
                  </p>
                </div>
                <svg className={cn("w-4 h-4", isTransparent ? "text-white" : "text-[#0C0C0F]")} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-black/10 py-2 z-20">
                    <div className="px-4 py-3 border-b border-black/10">
                      <p className="font-[Shubbak] font-medium text-[#0C0C0F]">{user.name || "مستخدم"}</p>
                      <p className="font-[Shubbak] text-sm text-[#6b7280]">{user.email}</p>
                      <span className="inline-block mt-2 px-2 py-1 rounded-full text-xs font-medium bg-[#a5fe3d]/20 text-[#2A8754]">
                        {user.accountType === "PLAYER" ? "لاعب" : "ولي أمر"}
                      </span>
                    </div>
                    <Link
                      href={user.accountType === "PLAYER" ? "/dashboard/player" : "/dashboard/parent"}
                      className="flex items-center gap-3 px-4 py-3 font-[Shubbak] text-sm text-[#0C0C0F] hover:bg-[#2A8754]/10 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <LayoutDashboard className="w-4 h-4" strokeWidth={2} />
                      لوحة التحكم
                    </Link>
                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 font-[Shubbak] text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" strokeWidth={2} />
                      تسجيل الخروج
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            /* Auth dropdown for non-logged in users */
            <div className="relative">
              <button
                onClick={() => setAuthOpen(!authOpen)}
                className={cn(
                  "font-[Shubbak] text-sm font-medium px-5 py-2 rounded-full transition-colors duration-300 flex items-center gap-2",
                  isTransparent
                    ? "text-white hover:text-white/70 border border-white/40 hover:border-white/60"
                    : "text-[#2A8754] hover:text-[#0C0C0F] border border-[#2A8754] hover:border-[#0C0C0F]",
                )}
              >
                {authMenu.label}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {authOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setAuthOpen(false)} />
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-black/10 py-2 z-20">
                    <Link
                      href={authMenu.loginBtn.href}
                      className="block px-4 py-2 font-[Shubbak] text-sm text-[#0C0C0F] hover:bg-[#2A8754]/10 hover:text-[#2A8754] transition-colors"
                      onClick={() => setAuthOpen(false)}
                    >
                      {authMenu.loginBtn.label}
                    </Link>
                    <Link
                      href={authMenu.registerBtn.href}
                      className="block px-4 py-2 font-[Shubbak] text-sm text-[#0C0C0F] hover:bg-[#2A8754]/10 hover:text-[#2A8754] transition-colors"
                      onClick={() => setAuthOpen(false)}
                    >
                      {authMenu.registerBtn.label}
                    </Link>
                  </div>
                </>
              )}
            </div>
          )}

          {/* WhatsApp CTA */}
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-3 font-[Shubbak] text-sm font-bold px-5 py-2.5 rounded-full border transition-colors duration-300",
              "bg-[#2A8754] text-white border-[#2A8754] hover:bg-[#a5fe3d] hover:text-[#0C0C0F] hover:border-[#a5fe3d]",
            )}
          >
            <span>{cta.label}</span>
            <span
              className={cn(
                "w-[22px] h-[22px] rounded-full flex items-center justify-center transition-colors duration-300",
                arrowRotate,
                "bg-white",
              )}
            >
              <svg
                className="w-3 h-3 stroke-[#2A8754] fill-none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        </div>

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

          {/* Auth buttons - Mobile */}
          <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-black/10">
            <Link
              href={authMenu.loginBtn.href}
              className="text-center border-2 border-[#2A8754] text-[#2A8754] font-[Shubbak] font-medium py-2.5 rounded-full hover:bg-[#2A8754] hover:text-white transition-colors"
              onClick={() => setOpen(false)}
            >
              {authMenu.loginBtn.label}
            </Link>
            <Link
              href={authMenu.registerBtn.href}
              className="text-center bg-[#2A8754] text-white font-[Shubbak] font-bold py-3 rounded-full hover:bg-[#0C0C0F] transition-colors"
              onClick={() => setOpen(false)}
            >
              {authMenu.registerBtn.label}
            </Link>
          </div>

          {/* WhatsApp CTA - Mobile */}
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-center bg-[#2A8754] text-white font-[Shubbak] font-bold py-3 rounded-full hover:bg-[#0C0C0F] transition-colors"
            onClick={() => setOpen(false)}
          >
            {cta.label}
          </a>
        </div>
      )}
    </header>
  );
}