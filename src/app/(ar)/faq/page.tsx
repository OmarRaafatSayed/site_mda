import type { Metadata } from "next";
import { Navbar }     from "@/components/sites/mda/Navbar";
import { Footer }     from "@/components/sites/mda/Footer";
import { FaqHero }    from "@/components/sites/mda/faq/FaqHero";
import { FaqAccordion } from "@/components/sites/mda/faq/FaqAccordion";
import { AiSection }  from "@/components/sites/mda/AiSection";

export const metadata: Metadata = {
  title: "الأسئلة الشائعة — MDA Football Club",
  description: "الأسئلة الشائعة حول نادي مدى لكرة القدم",
};

const faqGroups = [
  {
    title: "سياسة الإرجاع",
    items: [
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
    ],
  },
  {
    title: "تسليم المنتج",
    items: [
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
    ],
  },
  {
    title: "طرق الدفع",
    items: [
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
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <main>
        <FaqHero />
        {faqGroups.map((g, i) => (
          <FaqAccordion key={g.title} title={g.title} items={g.items} dark={i % 2 === 1} />
        ))}
        <AiSection />
      </main>
      <Footer />
    </>
  );
}
