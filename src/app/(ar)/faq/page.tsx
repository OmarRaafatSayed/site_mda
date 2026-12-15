import type { Metadata } from "next";
import { Navbar } from '@/components/sites/mda/Navbar';
import { Footer } from '@/components/sites/mda/Footer';
import { FAQHero } from '@/components/sites/mda/faq/FAQHero';
import { FAQList } from '@/components/sites/mda/faq/FAQList';
import { FAQCTA } from '@/components/sites/mda/faq/FAQCTA';

export const metadata: Metadata = {
  title: "الأسئلة الشائعة — MDA Football Club",
  description: "إجابات على أكثر الأسئلة شيوعاً حول أكاديمية MDA",
};

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main>
        <FAQHero />
        <FAQList />
        <FAQCTA />
      </main>
      <Footer />
    </>
  );
}
