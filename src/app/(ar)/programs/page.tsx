import type { Metadata } from "next";
import { Navbar } from '@/components/sites/mda/Navbar';
import { Footer } from '@/components/sites/mda/Footer';
import { ProgramsHero } from '@/components/sites/mda/programs/ProgramsHero';
import { PricingSection } from '@/components/sites/mda/programs/PricingSection';
import { ProgramsCTA } from '@/components/sites/mda/programs/ProgramsCTA';

export const metadata: Metadata = {
  title: "برامجنا واشتراكاتنا — MDA Football Club",
  description: "اختر الخطة المناسبة لك وابدأ رحلتك نحو الاحتراف",
};

export default function ProgramsPage() {
  return (
    <>
      <Navbar />
      <main>
        <ProgramsHero />
        <PricingSection />
        <ProgramsCTA />
      </main>
      <Footer />
    </>
  );
}
