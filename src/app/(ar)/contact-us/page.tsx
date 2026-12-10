import type { Metadata } from "next";
import { Navbar }      from "@/components/sites/mda/Navbar";
import { Footer }      from "@/components/sites/mda/Footer";
import { ContactHero }  from "@/components/sites/mda/contact/ContactHero";
import { ContactForm }  from "@/components/sites/mda/contact/ContactForm";
import { ContactInfo }  from "@/components/sites/mda/contact/ContactInfo";

export const metadata: Metadata = {
  title: "تواصل معنا — MDA Football Club",
  description: "اتصل بنادي مدى لكرة القدم — عندك أسئلة؟ يلا نتكلم كورة!",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactHero />
        <ContactForm />
        <ContactInfo />
      </main>
      <Footer />
    </>
  );
}
