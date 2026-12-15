import type { Metadata } from "next";
import { Navbar } from '@/components/sites/mda/Navbar';
import { Footer } from '@/components/sites/mda/Footer';
import { TeamHero } from '@/components/sites/mda/team/TeamHero';
import { TeamIntro } from '@/components/sites/mda/team/TeamIntro';
import { TeamGrid } from '@/components/sites/mda/team/TeamGrid';
import { TeamStats } from '@/components/sites/mda/team/TeamStats';
import { TeamCTA } from '@/components/sites/mda/team/TeamCTA';

export const metadata: Metadata = {
  title: "الجهاز الفني والإداري — MDA Football Club",
  description: "فريق محترف من المدربين والمتخصصين لتطوير موهبة أبنائكم",
};

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main>
        <TeamHero />
        <TeamIntro />
        <TeamGrid />
        <TeamStats />
        <TeamCTA />
      </main>
      <Footer />
    </>
  );
}
