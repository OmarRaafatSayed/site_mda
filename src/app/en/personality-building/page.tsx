import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { ProgramPage } from "@/components/sites/mda/programs/ProgramPage";

export const metadata: Metadata = {
  title: "Personality Building — MDA Football Club",
  description: "A dedicated department to develop mental and behavioral capabilities",
};

export default function EnPersonalityBuildingPage() {
  return (
    <>
      <Navbar lang="en" />
      <ProgramPage
        label="Personality Building"
        titleA="Personality"
        titleB="Building"
        intro="At Mda FC we believe that personality development is just as vital as physical skill enhancement. That's why we have established a dedicated department to foster self-confidence and develop the mental and behavioral capabilities of our players both on and off the field."
        featuresTitle="What Makes Our Personality Building Program Unique?"
        features={[
          { title: "A Holistic and Supportive Environment", text: "We provide an integrated environment that promotes positive values and boosts players' self-confidence through the respectful and encouraging interactions of coaches and staff, fostering an exemplary behavioral model." },
          { title: "Comprehensive Educational Curriculum", text: "Our program is rooted in a scientifically designed curriculum that addresses the psychological and leadership aspects of players, focusing on: Mental Resilience, Leadership Skills, Analysis and Decision-Making, and Creativity." },
          { title: "Regular Educational Sessions", text: "We organize weekly lectures covering these essential topics, ensuring consistent and comprehensive development for all players." },
          { title: "A Specialized Knowledge Library", text: "Our well-curated library offers a collection of books and resources aimed at supporting players on their journey of self-improvement, with a weekly reading schedule that encourages them to harness the power of knowledge." },
        ]}
        ctaText="By joining us, you give your child the opportunity to become an influential individual!"
        ctaButton="Apply now"
        ctaHref="/en/contact-us"
      />
      <Footer lang="en" />
    </>
  );
}
