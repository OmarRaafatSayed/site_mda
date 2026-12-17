import type { Metadata } from "next";
import { Navbar } from '@/components/sites/mda/Navbar';
import { Footer } from '@/components/sites/mda/Footer';
import { ProgramsHero } from '@/components/sites/mda/programs/ProgramsHero';
import { PricingSection } from '@/components/sites/mda/programs/PricingSection';
import { ProgramsCTA } from '@/components/sites/mda/programs/ProgramsCTA';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = {
  title: "برامجنا واشتراكاتنا — مدى",
  description: "اختر الخطة المناسبة لك وابدأ رحلتك نحو الاحتراف",
};

export const revalidate = 60; // Revalidate every 60 seconds

async function getPrograms() {
  try {
    const programs = await prisma.programs.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' }
    });
    
    // Convert Decimal to number for client components
    return programs.map(p => ({
      ...p,
      price: Number(p.price)
    }));
  } catch (error) {
    console.error("Failed to fetch programs:", error);
    return [];
  }
}

export default async function ProgramsPage() {
  const programs = await getPrograms();

  return (
    <>
      <Navbar />
      <main>
        <ProgramsHero />
        <PricingSection programs={programs} />
        <ProgramsCTA />
      </main>
      <Footer />
    </>
  );
}
