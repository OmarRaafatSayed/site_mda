import { Navbar }          from "@/components/sites/mda/Navbar";
import { Hero }             from "@/components/sites/mda/Hero";
import { AboutSection }     from "@/components/sites/mda/AboutSection";
import { ProgramsSection }  from "@/components/sites/mda/ProgramsSection";
import { DisciplineSection } from "@/components/sites/mda/DisciplineSection";

import { NewsSection }      from "@/components/sites/mda/NewsSection";
import { BlackMarqueeSection } from "@/components/sites/mda/BlackMarqueeSection";
import { Footer }           from "@/components/sites/mda/Footer";

export default function ArabicHomePage() {
  return (
    <>
      <Navbar lang="ar" />
      <main>
        <Hero lang="ar" />
        <AboutSection lang="ar" />
        <ProgramsSection lang="ar" />
        <DisciplineSection lang="ar" />
        <NewsSection lang="ar" />
        <BlackMarqueeSection lang="ar" />
      </main>
      <Footer lang="ar" />
    </>
  );
}