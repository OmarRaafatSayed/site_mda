import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { ProgramPage } from "@/components/sites/mda/programs/ProgramPage";

export const metadata: Metadata = {
  title: "Recovery — MDA Football Club",
  description: "Comprehensive recovery solutions at MDA FC",
};

export default function EnRecoveryPage() {
  return (
    <>
      <Navbar lang="en" />
      <ProgramPage
        label="Recovery"
        titleA="Recovery"
        intro="At Mda FC, we understand that recovery is an essential component of athletic performance. Proper recovery not only ensures players remain at their peak physical condition but also minimizes the risk of injuries, enabling them to perform consistently at their best."
        featuresTitle="Our Comprehensive Recovery Solutions"
        features={[
          { title: "On-Field Massage Tools", text: "We offer advanced on-field massage tools designed to provide immediate relief and relaxation during training sessions and matches, ensuring players are always ready to perform." },
          { title: "Clinical Massage by Specialists", text: "Our professional massage therapists deliver tailored massage sessions to target specific muscle groups, alleviate tension, and promote optimal recovery." },
          { title: "Cutting-Edge Recovery Suit", text: "We utilize the latest globally recognized recovery technology to accelerate muscle recovery and enhance overall physical rejuvenation." },
          { title: "Equipped Ice Baths", text: "We offer state-of-the-art ice baths designed to reduce inflammation, relieve muscle soreness, and boost recovery after intense physical activity." },
          { title: "Coordination with Physical Therapy Clinic", text: "Our physical therapy experts provide personalized recovery sessions that incorporate advanced techniques to help players recover faster and build resilience against future injuries." },
          { title: "Coordination with Nutrition Clinic", text: "We recognize that comprehensive recovery extends beyond physical sessions. That's why we offer integrated nutritional programs in collaboration with our dedicated nutrition clinic." },
        ]}
        ctaText="Elevate your game by prioritizing recovery."
        ctaButton="Apply now"
        ctaHref="/en/contact-us"
      />
      <Footer lang="en" />
    </>
  );
}
