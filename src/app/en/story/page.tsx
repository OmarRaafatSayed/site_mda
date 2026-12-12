import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";

export const metadata: Metadata = {
  title: "Story — MDA Football Club",
  description: "From scratch, we're building an empire!",
};

const missions = [
  { icon: "/wp/wp-content/uploads/2024/04/icon-4.svg",            text: "Training and qualifying the player according to international standards through comprehensive football preparation." },
  { icon: "/wp/wp-content/uploads/2024/04/icon-3.svg",            text: "Fitness training for players to enhance strength and physical endurance." },
  { icon: "/wp/wp-content/uploads/2024/10/footballer_1909621.svg", text: "Developing the player's mindset to strengthen determination and resilience in the face of various challenges." },
  { icon: "/wp/wp-content/uploads/2024/04/icon-7.svg",            text: "Comprehensive preparation for all aspects of the player's personal, professional, and psychological development." },
];

export default function EnglishStoryPage() {
  return (
    <>
      <Navbar lang="en" />
      <main>
        {/* Hero */}
        <section
          className="relative min-h-[70vh] flex items-end overflow-hidden"
          style={{
            backgroundImage: `url("/wp/wp-content/uploads/2024/02/young-boys-playing-soccer-game-junior-competition-sport-school-final-match-football-tournament-kids.webp")`,
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E29] via-[#0E0E29]/60 to-transparent" />
          <div className="relative z-10 px-6 md:px-11 pb-20 pt-40 max-w-4xl">
            <span className="text-white/50 font-[Shubbak] text-sm tracking-widest">
              [ Our Story ]
            </span>
            <h1 className="mt-4 font-[Shubbak] font-black text-5xl md:text-7xl text-white leading-tight">
              From scratch,
              <br />
              <span className="text-[#AFFE3D]">we&apos;re building an empire!</span>
            </h1>
          </div>
        </section>

        {/* Why — image + text */}
        <section className="bg-[#F5F5F5] py-24 px-6 md:px-11">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <Image
                src="/wp/wp-content/uploads/2024/11/rex-football-club-training.jpeg"
                alt="MDA training"
                width={1280}
                height={711}
                className="w-full rounded-2xl object-cover"
                priority
              />
            </div>
            <div className="flex flex-col gap-6">
              <span className="text-[#0C0C0F]/40 font-[Shubbak] text-sm tracking-widest">
                [ Why choose Mda ]
              </span>
              <h2 className="font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F] leading-tight">
                From the very first moment,
                <br />
                <span className="text-[#2A8754]">Mda FC wasn&apos;t just a dream</span>
              </h2>
              <p className="font-[Shubbak] text-[#0C0C0F]/70 text-base leading-relaxed">
                It was a clear challenge to break the rules in the world of football.
                The challenge began when we decided to create an Egyptian club that
                meets the finest global standards, providing everything a football
                player needs to reach their full potential. We dreamed of creating
                the ideal environment for young Egyptian players, a place that blends
                the latest technologies with top-tier training expertise.
              </p>
            </div>
          </div>
        </section>

        {/* Idea */}
        <section id="idea" className="bg-[#F5F5F5] pb-24 px-6 md:px-11">
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            <h2 className="font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F] leading-tight">
              A vision born from our passion for football.
            </h2>
            <p className="font-[Shubbak] text-[#0C0C0F]/70 text-base leading-relaxed">
              We faced major challenges, from finding the perfect location to selecting
              the best coaching staff and acquiring the latest equipment and technology.
            </p>
            <p className="font-[Shubbak] text-[#0C0C0F]/70 text-base leading-relaxed">
              It wasn&apos;t easy—changing an entire culture in a football-rich nation
              like Egypt is no small feat. But with determination and perseverance, we
              overcame every obstacle and built a world-class club from the ground up.
              Today, we are proud of Mda FC, a story of champions creating champions—a
              story of challenge and triumph for the Egyptian spirit.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="bg-[#0C0C0F] py-24 px-6 md:px-11">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-[Shubbak] font-black text-3xl md:text-4xl text-white mb-14">
              Our Mission
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              {missions.map((m, i) => (
                <div
                  key={i}
                  className="bg-[#1a1a1a] rounded-2xl p-7 flex flex-col gap-5 hover:bg-[#2A8754]/20 transition-colors duration-300"
                >
                  <Image src={m.icon} alt="" width={56} height={56} className="w-12 h-12 object-contain" />
                  <p className="font-[Shubbak] text-white/80 text-sm leading-relaxed">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
