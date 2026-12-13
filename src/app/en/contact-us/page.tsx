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
      <main className="w-full">
        {/* Hero */}
        <section
          className="relative w-full min-h-[55vh] flex items-end overflow-hidden"
          style={{
            backgroundImage: `url("/wp/wp-content/uploads/2024/11/rex-football-club-playground.jpeg")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/75 to-[#0C0C0F]/30" />
          <div className="relative z-10 w-full px-6 sm:px-10 md:px-16 lg:px-24 pb-16 pt-36">
            <div className="max-w-5xl">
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
          </div>
        </section>

        {/* Form */}
        <ContactFormEn />
      </main>
      <Footer lang="en" />
    </>
  );
}

function ContactFormEn() {
  return (
    <section className="w-full bg-[#F5F5F5] py-24">
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-12 items-center">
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

          {/* WhatsApp CTA */}
          <div className="md:col-span-3 bg-[#0C0C0F] rounded-3xl p-8 md:p-10 text-center">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-[#25D366] flex items-center justify-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              
              <h2 className="font-[Shubbak] font-black text-2xl md:text-3xl text-white">
                Contact Us on WhatsApp
              </h2>
              
              <p className="font-[Shubbak] text-white/60 text-base max-w-md">
                Connect with us directly on WhatsApp — Questions? Suggestions? We&apos;re here for you.
              </p>

              <a
                href="https://wa.me/201234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 bg-[#25D366] text-white font-[Shubbak] font-bold text-base px-8 py-4 rounded-full hover:bg-[#20BA5A] transition-colors inline-flex items-center gap-3"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Start WhatsApp Conversation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
