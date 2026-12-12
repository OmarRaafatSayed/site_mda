import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { ProgramPage } from "@/components/sites/mda/programs/ProgramPage";

export const metadata: Metadata = {
  title: "Football Training & Education — MDA Football Club",
  description: "Exceptional training programs combining academic knowledge with global methodologies",
};

export default function EnFootballTrainingPage() {
  return (
    <>
      <Navbar lang="en" />
      <ProgramPage
        label="Football Training & Education"
        titleA="Football Training"
        titleB="& Education"
        intro="At Mda FC we are committed to enhancing the skills and abilities of our players by offering exceptional training programs that combine academic knowledge with the latest global training methodologies."
        featuresTitle="What Makes Our Training Programs Exceptional?"
        features={[
          { title: "Advanced and Customized Training for Each Team", text: "We provide meticulously designed training sessions tailored to the level of each team, focusing on developing both technical and tactical skills for every player." },
          { title: "Academic Education and Strategic Planning", text: "Our educational programs aim to provide a deeper understanding of football, including strategic planning and performance analysis, with a structured weekly lecture curriculum to equip players with theoretical knowledge." },
          { title: "Field Analysis Using Cutting-Edge Technology", text: "We utilize advanced technology to analyze players' performance on the field, allowing us to identify areas for improvement and address them precisely." },
          { title: "Individualized Training to Address Weaknesses", text: "We focus on enhancing each player's performance individually through customized training programs designed to tackle weaknesses and amplify strengths." },
          { title: "Utilizing the Latest Global Technology", text: "Our training approach integrates state-of-the-art equipment and modern training techniques to ensure optimal results and a comprehensive, cutting-edge experience." },
        ]}
        ctaText="Contact us now to discover more about our future vision in football development"
        ctaButton="Contact us"
        ctaHref="/en/contact-us"
      />
      <Footer lang="en" />
    </>
  );
}
