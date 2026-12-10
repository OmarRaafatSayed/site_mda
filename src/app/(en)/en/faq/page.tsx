import type { Metadata } from "next";
import { NavbarEn } from "@/components/sites/mda/en/NavbarEn";
import { FooterEn } from "@/components/sites/mda/en/FooterEn";
import { FaqAccordion } from "@/components/sites/mda/faq/FaqAccordion";
import { AiEn } from "@/components/sites/mda/en/sections/AiEn";

export const metadata: Metadata = {
  title: "FAQ — MDA Football Club",
  description: "MDA's frequently asked questions",
};

const faqItems = [
  {
    q: "What payment methods can I use?",
    a: "Hub offers a range of skincare products that are feminine, delicate and long-lasting with vitamins and nutritions to improve your skin condition.",
  },
  {
    q: "What should I do if the payment is not accepted?",
    a: "Hub offers a range of skincare products that are feminine, delicate and long-lasting with vitamins and nutritions to improve your skin condition.",
  },
  {
    q: "Can I purchase from outside the US or Canada?",
    a: "Hub offers a range of skincare products that are feminine, delicate and long-lasting with vitamins and nutritions to improve your skin condition.",
  },
  {
    q: "Can I change the shipping address?",
    a: "Hub offers a range of skincare products that are feminine, delicate and long-lasting with vitamins and nutritions to improve your skin condition.",
  },
];

const groups = [
  { title: "Return Policy",      items: faqItems },
  { title: "Product Delivery",   items: faqItems },
  { title: "Payment Methods",    items: faqItems },
];

export default function EnglishFaqPage() {
  return (
    <>
      <NavbarEn />
      <main>
        {/* Hero */}
        <section
          className="relative min-h-[45vh] flex items-end overflow-hidden"
          style={{
            backgroundImage: `url("/wp/wp-content/uploads/2024/11/rex-football-club-tote-bag.jpeg")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/70 to-[#0C0C0F]/30" />
          <div className="relative z-10 px-6 md:px-11 pb-14 pt-36">
            <h1 className="font-[Shubbak] font-black text-4xl md:text-6xl text-white leading-tight">
              MDA&apos;S
              <br />
              <span className="text-[#AFFE3D]">FAQ</span>
            </h1>
          </div>
        </section>

        {groups.map((g, i) => (
          <FaqAccordion key={g.title} title={g.title} items={g.items} dark={i % 2 === 1} />
        ))}

        <AiEn />
      </main>
      <FooterEn />
    </>
  );
}
