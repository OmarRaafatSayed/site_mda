import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { ProgramPage } from "@/components/sites/mda/programs/ProgramPage";

export const metadata: Metadata = {
  title: "Full Medical Team — MDA Football Club",
  description: "A holistic approach to athletic development",
};

export default function EnFullMedicalTeamPage() {
  return (
    <>
      <Navbar lang="en" />
      <ProgramPage
        label="Full Medical Team"
        titleA="Full Medical"
        titleB="Team"
        intro="At (Mda Football Club), we believe that a healthy athlete is a thriving athlete. That's why we've built a comprehensive medical team dedicated to ensuring every player's physical and mental well-being, so they can perform at their best both on and off the field."
        featuresTitle="A Holistic Approach to Athletic Development"
        features={[
          { title: "Comprehensive Medical Assessments", text: "Every journey at (Mda FC) begins with a detailed medical evaluation to ensure optimal health and performance. We conduct thorough assessments of joint functionality, range of motion, muscle strength, and balance, identifying potential risks to prevent injuries." },
          { title: "Expert Physical Therapy", text: "From cutting-edge techniques to personalized treatment plans, our physical therapy sessions cater to every athlete's needs, providing tailored recovery programs that help athletes prevent injuries, recover faster, and maintain peak performance." },
          { title: "Personalized Nutrition Plans", text: "Nutrition is the cornerstone of athletic success. Our professional nutritionists craft customized meal plans to fuel every player's journey toward greatness." },
          { title: "Psychological Support", text: "We understand that mental strength is just as important as physical ability. Our dedicated mental health professionals and sports psychologists offer sessions to enhance focus, build confidence, and manage stress." },
          { title: "Mental Coaching for Excellence", text: "Our mental coaches work closely with players to develop resilience, discipline, and a winning mindset, ensuring they're prepared for any challenge." },
        ]}
        ctaText="Give your child the gift of professional care and guidance."
        ctaSub="With our medical team's support, your young athlete will have all the tools they need to achieve their dreams while staying healthy and strong."
        ctaButton="Contact us"
        ctaHref="/en/contact-us"
      />
      <Footer lang="en" />
    </>
  );
}
