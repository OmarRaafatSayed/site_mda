import type { Metadata } from "next";
import { Navbar }        from "@/components/sites/mda/Navbar";
import { Footer }        from "@/components/sites/mda/Footer";
import { StoryHero }     from "@/components/sites/mda/story/StoryHero";
import { StoryWhy }      from "@/components/sites/mda/story/StoryWhy";
import { StoryMarquee }  from "@/components/sites/mda/story/StoryMarquee";
import { StoryIdea }     from "@/components/sites/mda/story/StoryIdea";
import { StoryMission }  from "@/components/sites/mda/story/StoryMission";

export const metadata: Metadata = {
  title: "قصتنا — MDA Football Club",
  description: "من الصفر بنبني إمبراطورية — قصة نادي مدى لكرة القدم",
};

export default function StoryPage() {
  return (
    <>
      <Navbar />
      <main>
        <StoryHero />
        <StoryWhy />
        <StoryMarquee />
        <StoryIdea />
        <StoryMission />
      </main>
      <Footer />
    </>
  );
}
