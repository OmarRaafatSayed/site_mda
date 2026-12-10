import { Navbar }           from "@/components/sites/mda/Navbar";
import { Hero }             from "@/components/sites/mda/Hero";
import { AboutSection }     from "@/components/sites/mda/AboutSection";
import { ProgramsSection }  from "@/components/sites/mda/ProgramsSection";
import { MarqueeBanner }    from "@/components/sites/mda/MarqueeBanner";
import { DisciplineSection } from "@/components/sites/mda/DisciplineSection";
import { NewsSection }      from "@/components/sites/mda/NewsSection";
import { AiSection }        from "@/components/sites/mda/AiSection";
import { PartnersSection }  from "@/components/sites/mda/PartnersSection";
import { Footer }           from "@/components/sites/mda/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ProgramsSection />
        <MarqueeBanner />
        <DisciplineSection />
        <NewsSection />
        <AiSection />
        <PartnersSection />
      </main>
      <Footer />
    </>
  );
}
