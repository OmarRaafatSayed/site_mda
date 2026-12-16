import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { ContactHeroEn } from "@/components/sites/mda/contact/ContactHeroEn";
import { ContactFormEn } from "@/components/sites/mda/contact/ContactFormEn";

export const metadata: Metadata = {
  title: "Contact Us — MDA Football Club",
  description: "Got Questions? Let's Talk Football!",
};

export default function EnglishContactPage() {
  return (
    <>
      <Navbar lang="en" />
      <main>
        <ContactHeroEn />
        <ContactFormEn />
      </main>
      <Footer lang="en" />
    </>
  );
}
