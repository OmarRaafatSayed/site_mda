import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { ProgramPage } from "@/components/sites/mda/programs/ProgramPage";

export const metadata: Metadata = {
  title: "Equipped Transportation — MDA Football Club",
  description: "A first-of-its-kind transportation service for sports clubs",
};

export default function EnEquippedTransportationPage() {
  return (
    <>
      <Navbar lang="en" />
      <ProgramPage
        label="Equipped Transportation"
        titleA="Equipped"
        titleB="Transportation"
        intro="At MDA FC, we are proud to introduce a first-of-its-kind transportation service, setting a new standard in convenience and accessibility for sports clubs."
        featuresTitle="What Makes Our Transportation Service Unique?"
        features={[
          { title: "Designed with Parents in Mind", text: "We understand the challenges parents face in balancing work, household responsibilities, and their children's training schedules. Our service relieves that burden by ensuring players arrive on time for every session." },
          { title: "Saving Time, Effort, and Money", text: "Our transportation service is cost-effective and designed to save parents the time and energy spent coordinating and commuting, while ensuring their children never miss a training session." },
          { title: "Ensuring Training Consistency", text: "By providing reliable and timely transportation, we ensure players attend all training sessions regularly and punctually, maximizing the value of their program and enhancing their overall development." },
          { title: "Modern and Flexible Fleet", text: "We utilize a fleet of modern vehicles, including cars and buses, tailored to meet the specific needs of our members. Each vehicle is equipped with advanced safety features and maintained to the highest standards." },
          { title: "Verified Professional Drivers", text: "Our team of drivers undergoes rigorous screening and training, including security, psychological, and health checks, to guarantee the utmost reliability and safety for our members." },
        ]}
        ctaText="Join the future of sports transportation"
        ctaButton="Apply now"
        ctaHref="/en/contact-us"
      />
      <Footer lang="en" />
    </>
  );
}
