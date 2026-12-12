import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { TeamSection } from "@/components/sites/mda/first-team/TeamSection";
import { CoachesSection } from "@/components/sites/mda/first-team/CoachesSection";

export const metadata: Metadata = {
  title: "Squad — MDA Football Club",
  description: "Meet the MDA Football Club first team",
};

export default function EnglishTeamPage() {
  return (
    <>
      <Navbar lang="en" />
      <main>
        {/* Hero */}
        <section
          className="relative min-h-[50vh] flex items-end overflow-hidden"
          style={{
            backgroundImage: `url("/wp/wp-content/uploads/2025/06/Ar-pattern-3.png")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/70 to-[#0C0C0F]/30" />
          <div className="relative z-10 px-6 md:px-11 pb-16 pt-36">
            <h1 className="font-[Shubbak] font-black text-5xl md:text-7xl text-white leading-tight">
              First
              <br />
              <span className="text-[#AFFE3D]">Team</span>
            </h1>
          </div>
        </section>

        <TeamSection
          title="Goalkeepers"
          players={[
            { number: 1,  name: "Courtois", role: "Goalkeeper" },
            { number: 13, name: "Lunin",    role: "Goalkeeper" },
            { number: 25, name: "Kepa",     role: "Goalkeeper" },
          ]}
        />
        <TeamSection
          title="Defenders"
          dark
          players={[
            { number: 4,  name: "Sergio",   role: "Defender" },
            { number: 5,  name: "Raphael",   role: "Defender" },
            { number: 2,  name: "Carvajal", role: "Defender" },
            { number: 12, name: "Marcelo",  role: "Defender" },
          ]}
        />
        <TeamSection
          title="Midfielders"
          players={[
            { number: 8,  name: "Kroos",     role: "Midfielder" },
            { number: 10, name: "Modric",    role: "Midfielder" },
            { number: 14, name: "Casemiro",  role: "Midfielder" },
            { number: 15, name: "Valverde",  role: "Midfielder" },
            { number: 12, name: "Camavinga", role: "Midfielder" },
            { number: 18, name: "Tchouameni", role: "Midfielder" },
          ]}
        />
        <TeamSection
          title="Forwards"
          dark
          players={[
            { number: 9,  name: "Benzema",   role: "Forward" },
            { number: 7,  name: "Vinicius",  role: "Forward" },
            { number: 11, name: "Rodrygo",   role: "Forward" },
            { number: 21, name: "Asensio",   role: "Forward" },
            { number: 23, name: "Hazard",    role: "Forward" },
            { number: 24, name: "Mariano",   role: "Forward" },
          ]}
        />
        <CoachesSection
          coaches={[
            { name: "Ancelotti",     role: "Head Coach" },
            { name: "Dr. Ancelotti", role: "Assistant Coach" },
            { name: "Mauri",         role: "Fitness Coach" },
            { name: "Lopez",         role: "Goalkeeper Coach" },
          ]}
        />
      </main>
      <Footer lang="en" />
    </>
  );
}
