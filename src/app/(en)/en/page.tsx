import type { Metadata } from "next";
import { NavbarEn }          from "@/components/sites/mda/en/NavbarEn";
import { FooterEn }          from "@/components/sites/mda/en/FooterEn";
import { HeroEn }            from "@/components/sites/mda/en/sections/HeroEn";
import { AboutEn }           from "@/components/sites/mda/en/sections/AboutEn";
import { ProgramsEn }        from "@/components/sites/mda/en/sections/ProgramsEn";
import { MarqueeEn }         from "@/components/sites/mda/en/sections/MarqueeEn";
import { DisciplineEn }      from "@/components/sites/mda/en/sections/DisciplineEn";
import { NewsEn }            from "@/components/sites/mda/en/sections/NewsEn";
import { AiEn }              from "@/components/sites/mda/en/sections/AiEn";
import { PartnersEn }        from "@/components/sites/mda/en/sections/PartnersEn";

export const metadata: Metadata = {
  title: "MDA FOOTBALL CLUB – WON'T STOP",
  description: "MDA Football Club — Endless possibilities, boundless standards",
};

export default function EnglishHomePage() {
  return (
    <>
      <NavbarEn />
      <main>
        <HeroEn />
        <AboutEn />
        <ProgramsEn />
        <MarqueeEn />
        <DisciplineEn />
        <NewsEn />
        <AiEn />
        <PartnersEn />
      </main>
      <FooterEn />
    </>
  );
}
