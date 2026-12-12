import { Navbar }          from "@/components/sites/mda/Navbar";
import { Hero }             from "@/components/sites/mda/Hero";
import { AboutSection }     from "@/components/sites/mda/AboutSection";
import { ProgramsSection }  from "@/components/sites/mda/ProgramsSection";
import { MarqueeBanner }    from "@/components/sites/mda/MarqueeBanner";
import { DisciplineSection } from "@/components/sites/mda/DisciplineSection";
import { NewsSection }      from "@/components/sites/mda/NewsSection";
import { BlackHashtagSection } from "@/components/sites/mda/BlackHashtagSection";
import { AiSection }        from "@/components/sites/mda/AiSection";
import { Footer }           from "@/components/sites/mda/Footer";

export default function ArabicHomePage() {
  return (
    <>
      <Navbar lang="ar" />
      <main>
        <Hero lang="ar" />
        <AboutSection lang="ar" />
        <ProgramsSection lang="ar" />
        <MarqueeBanner lang="ar" />
        <DisciplineSection lang="ar" />
        <NewsSection lang="ar" />
        <BlackHashtagSection />
        <AiSection lang="ar" />
      </main>
      <Footer lang="ar" />
    </>
  );
}
