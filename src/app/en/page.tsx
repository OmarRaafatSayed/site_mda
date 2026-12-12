import type { Metadata } from "next";
import { Navbar }          from "@/components/sites/mda/Navbar";
import { Hero }            from "@/components/sites/mda/Hero";
import { AboutSection }    from "@/components/sites/mda/AboutSection";
import { ProgramsSection } from "@/components/sites/mda/ProgramsSection";
import { MarqueeBanner }   from "@/components/sites/mda/MarqueeBanner";
import { DisciplineSection } from "@/components/sites/mda/DisciplineSection";
import { NewsSection }     from "@/components/sites/mda/NewsSection";
import { AiSection }       from "@/components/sites/mda/AiSection";

import { Footer }          from "@/components/sites/mda/Footer";

export const metadata: Metadata = {
  title: "MDA FOOTBALL CLUB â€“ WON'T STOP",
  description: "MDA Football Club â€” Endless possibilities, boundless standards",
};

export default function EnglishHomePage() {
  return (
    <>
      <Navbar lang="en" />
      <main>
        <Hero lang="en" />
        <AboutSection lang="en" />
        <ProgramsSection lang="en" />
        <MarqueeBanner lang="en" />
        <DisciplineSection lang="en" />
        <NewsSection lang="en" />
        <AiSection lang="en" />
      </main>
      <Footer lang="en" />
    </>
  );
}

