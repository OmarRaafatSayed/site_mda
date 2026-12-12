import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";

export const metadata: Metadata = {
  title: "Contact Us — MDA Football Club",
  description: "Got Questions? Let's Talk Football!",
};

const subjects = ["Registration", "Schedule", "Private Training", "Fees", "Other"];

export default function EnglishContactPage() {
  return (
    <>
      <Navbar lang="en" />
      <main>
        {/* Hero */}
        <section
          className="relative min-h-[55vh] flex items-end overflow-hidden"
          style={{
            backgroundImage: `url("/wp/wp-content/uploads/2024/11/rex-football-club-playground.jpeg")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/75 to-[#0C0C0F]/30" />
          <div className="relative z-10 px-6 md:px-11 pb-16 pt-36 max-w-5xl">
            <span className="text-white/50 font-[Shubbak] text-sm tracking-widest">
              [ Contact Us ]
            </span>
            <h1 className="mt-4 font-[Shubbak] font-black text-4xl md:text-6xl text-white leading-tight">
              Got Questions?
              <br />
              <span className="text-[#AFFE3D]">Let&apos;s Talk Football!</span>
            </h1>
            <p className="mt-6 font-[Shubbak] text-white/60 text-sm md:text-base leading-relaxed max-w-xl">
              At MDA Football Club, we&apos;re committed to connecting with our community,
              fans, players, and partners. Whether you&apos;re interested in joining the
              club, supporting our team, or simply want to learn more about us,
              we&apos;re here to help.
            </p>
          </div>
        </section>

        {/* Form */}
        <ContactFormEn />

        {/* Info */}
        <section className="bg-[#0C0C0F] py-20 px-6 md:px-11">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <span className="font-[Shubbak] font-bold text-white/40 text-xs uppercase tracking-widest">
                Address
              </span>
              <p className="font-[Shubbak] text-white/80 text-sm leading-loose">
                Building 12, Zone 4, Street 15
                <br />
                Sheikh Zayed City,
                <br />
                Giza Governorate, Cairo, Egypt.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-[Shubbak] font-bold text-white/40 text-xs uppercase tracking-widest">
                Phone & Email
              </span>
              <a href="tel:+2012135941" dir="ltr" className="font-[Shubbak] text-white/80 text-sm hover:text-[#AFFE3D] transition-colors w-fit">
                +2012135941
              </a>
              <a href="mailto:academy@rex.eg" dir="ltr" className="font-[Shubbak] text-white/80 text-sm hover:text-[#AFFE3D] transition-colors w-fit">
                academy@rex.eg
              </a>
              <a href="mailto:info@mdafc.com" dir="ltr" className="font-[Shubbak] text-white/80 text-sm hover:text-[#AFFE3D] transition-colors w-fit">
                info@mdafc.com
              </a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-[Shubbak] font-bold text-white/40 text-xs uppercase tracking-widest">
                Follow Us
              </span>
              <div className="flex items-center gap-5">
                {[
                  { label: "Facebook",  href: "#", path: "M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z", viewBox: "0 0 512 512" },
                  { label: "TikTok",    href: "#", path: "M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z", viewBox: "0 0 448 512" },
                  { label: "YouTube",   href: "https://www.youtube.com/watch?v=Yp4k6eSGgWw", path: "M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z", viewBox: "0 0 576 512" },
                  { label: "WhatsApp",  href: "https://wa.me/2012135941", path: "M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157z", viewBox: "0 0 448 512" },
                  { label: "Instagram", href: "#", path: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7z", viewBox: "0 0 448 512" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="text-white/70 hover:text-[#AFFE3D] hover:scale-110 transition-all"
                  >
                    <svg viewBox={s.viewBox} className="w-5 h-5 fill-current">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}

function ContactFormEn() {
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
          <h2 className="font-[Shubbak] font-black text-2xl md:text-3xl text-white mb-2">
            Send a Message
          </h2>
          <p className="font-[Shubbak] text-white/50 text-sm mb-8">
            Questions? Suggestions? We&apos;re here for you.
          </p>

          <form className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row gap-5">
              <input
                type="text"
                required
                placeholder="What's your name?"
                className="flex-1 bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2.5 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
              />
              <input
                type="email"
                required
                placeholder="Email address"
                className="flex-1 bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2.5 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
              />
            </div>

            <select
              required
              defaultValue=""
              className="bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2.5 outline-none focus:border-[#2A8754] transition-colors [&>option]:text-black"
            >
              <option value="" disabled>
                Select a subject
              </option>
              {subjects.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <textarea
              required
              rows={5}
              placeholder="Have Something to Say? We're All Ears at MDA!"
              className="bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2.5 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors resize-none"
            />

            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" required className="mt-1 accent-[#2A8754] w-4 h-4 shrink-0" />
              <span className="font-[Shubbak] text-white/60 text-xs leading-relaxed">
                I confirm that I agree to the{" "}
                <Link href="/en/terms-conditions" target="_blank" className="text-[#BEB9A5] hover:text-[#AFFE3D] transition-colors">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/en/privacy-policy" target="_blank" className="text-[#BEB9A5] hover:text-[#AFFE3D] transition-colors">
                  Privacy Policy
                </Link>
              </span>
            </label>

            <button
              type="submit"
              className="mt-2 bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm py-3.5 rounded-full hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
            >
              Start the Conversation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
