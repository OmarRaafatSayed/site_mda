import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { FaqAccordion } from "@/components/sites/mda/faq/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ — MDA Football Club",
  description: "MDA's frequently asked questions",
};

const groups = [
  {
    title: "Return Policy",
    items: [
      {
        q: "What is your return and exchange policy?",
        a: "You can return or exchange products within 14 days of receipt, provided they are in their original condition with all original labels and tags attached.",
      },
      {
        q: "How do I return a product?",
        a: "To return an item, please contact customer service via email or phone. You will be provided with return instructions and the appropriate shipping address.",
      },
      {
        q: "When will I receive my refund?",
        a: "Once we receive and inspect your returned item, the refund will be processed within 5-7 business days to your original payment method.",
      },
      {
        q: "Can I exchange a product instead of returning it?",
        a: "Yes, you can request to exchange the product for a different size or color if available. Contact customer service to arrange this.",
      },
    ],
  },
  {
    title: "Product Delivery",
    items: [
      {
        q: "How long does delivery take?",
        a: "Delivery typically takes 3-7 business days within the US and Canada, and 10-14 days for international orders.",
      },
      {
        q: "Can I track my order?",
        a: "Yes, once your order ships, you'll receive an email with a tracking number and instructions on how to track your shipment.",
      },
      {
        q: "What are the shipping costs?",
        a: "Shipping is free for orders over $100. For smaller orders, standard shipping costs $7.99 and express shipping costs $15.99.",
      },
      {
        q: "Do you ship to my address?",
        a: "We ship to most countries worldwide. Please check availability for your country when entering your delivery address during checkout.",
      },
    ],
  },
  {
    title: "Payment Methods",
    items: [
      {
        q: "What payment methods can I use?",
        a: "We accept major credit and debit cards (Visa, Mastercard, American Express), as well as PayPal, Apple Pay, and Google Pay.",
      },
      {
        q: "What should I do if the payment is not accepted?",
        a: "Verify that your card information and available balance are correct. If the problem persists, contact your bank or try a different payment method.",
      },
      {
        q: "Is payment secure on your site?",
        a: "Yes, we use bank-grade SSL encryption to protect all your financial transactions. All your payment information is fully protected.",
      },
      {
        q: "Can I pay in installments?",
        a: "Yes, we offer installment payment options through our partners like Afterpay and Klarna for eligible orders. These options will appear at checkout.",
      },
    ],
  },
];

export default function EnglishFaqPage() {
  return (
    <>
      <Navbar lang="en" />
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
      </main>
      <Footer lang="en" />
    </>
  );
}
