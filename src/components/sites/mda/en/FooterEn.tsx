import Image from "next/image";
import Link from "next/link";

export function FooterEn() {
  return (
    <footer className="bg-[#0C0C0F] border-t border-white/10 pt-16 pb-8 px-6 md:px-11">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 mb-12">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <Image
            src="/wp/wp-content/uploads/2024/02/mda-football-logo.png"
            alt="MDA FOOTBALL CLUB"
            width={56}
            height={56}
          />
          <p className="font-[Shubbak] text-white/50 text-sm leading-relaxed max-w-xs">
            MDA Football Club — Endless possibilities, boundless standards.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-3">
          <span className="font-[Shubbak] font-bold text-white/40 text-xs uppercase tracking-widest mb-2">
            Links
          </span>
          {[
            { href: "/en/story",      label: "Story" },
            { href: "/en/team",      label: "Squad" },
            { href: "/en/magazine",   label: "Magazine" },
            { href: "/en/faq",        label: "FAQ" },
            { href: "/en/contact-us", label: "Contact Us" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-[Shubbak] text-white/60 text-sm hover:text-white transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-3">
          <span className="font-[Shubbak] font-bold text-white/40 text-xs uppercase tracking-widest mb-2">
            Legal
          </span>
          {[
            { href: "/en/privacy-policy",    label: "Privacy Policy" },
            { href: "/en/terms-conditions",  label: "Terms & Conditions" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-[Shubbak] text-white/60 text-sm hover:text-white transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="mailto:info@mdafc.com"
            className="font-[Shubbak] text-white/60 text-sm hover:text-white transition-colors mt-2"
          >
            info@mdafc.com
          </a>
          <Link
            href="https://oryxa.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-[Shubbak] text-white/30 text-xs hover:text-white/60 transition-colors mt-4"
          >
            Powered by Oryxa Digital Services
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 text-center">
        <p className="font-[Shubbak] text-white/30 text-xs">
          © {new Date().getFullYear()} MDA Football Club. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
