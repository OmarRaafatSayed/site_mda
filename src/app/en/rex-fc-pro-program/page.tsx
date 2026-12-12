import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { ProgramPage } from "@/components/sites/mda/programs/ProgramPage";

export const metadata: Metadata = {
  title: "MDA FC Pro Program — MDA Football Club",
  description: "The most advanced, all-inclusive development program",
};

export default function EnRexFcProProgramPage() {
  return (
    <>
      <Navbar lang="en" />
      <ProgramPage
        label="MDA FC Pro Program"
        titleA="MDA FC"
        titleB="Pro Program"
        intro="At (Mda FC), we believe that greatness is built step by step, with every effort, every lesson, and every challenge shaping the future of our players. MDA PRO is not just a program—it's a transformational journey designed to develop champions on and off the field, the true meaning of a one-stop destination for football excellence."
        featuresTitle="Why Choose MDA PRO?"
        features={[
          { title: "Elite Football Training", text: "Precision coaching, AI-driven analytics, and advanced tactical development." },
          { title: "Comprehensive Fitness Development", text: "Strength, endurance, and agility training tailored for peak performance." },
          { title: "Advanced Mental Coaching", text: "Psychological resilience, leadership, and strategic decision-making skills." },
          { title: "Expert Nutrition Guidance", text: "Personalized meal plans and state-of-the-art nutrition assessment tools." },
          { title: "Professional Medical Assessments", text: "Cutting-edge diagnostics to prevent injuries and optimize player health." },
          { title: "Cutting-Edge Recovery Techniques", text: "Cryotherapy, ice baths, and professional sports massage for rapid recovery." },
          { title: "A 360° Approach to Excellence", text: "Every aspect of a player's growth is carefully designed to enhance both their athletic ability and personal development, guided by a team of highly skilled coaches, sports scientists, and mentors." },
        ]}
        ctaText="Join MDA PRO today!"
        ctaButton="Apply now"
        ctaHref="/en/contact-us"
      />
      <Footer lang="en" />
    </>
  );
}
