"use client";

import { useState } from 'react';
import Link from "next/link";
import { Navbar } from '@/components/sites/mda/Navbar';
import { Footer } from '@/components/sites/mda/Footer';

const faqs = [
  {
    question: 'What age groups are accepted at the academy?',
    answer: 'We accept players from 6 to 18 years old, divided into different age groups to ensure appropriate training.'
  },
  {
    question: 'Does the club provide transportation for players?',
    answer: 'Yes, we provide daily transportation to and from specific areas to facilitate player access to training.'
  },
  {
    question: 'What are the training times?',
    answer: 'Training takes place 5 days a week (Sunday to Thursday) in the evening from 4 PM to 8 PM.'
  },
  {
    question: 'Can I try the training before subscribing?',
    answer: 'Yes, we provide a free trial session for the guardian and player to learn about the academy level before committing.'
  },
  {
    question: 'Is there a specialized medical team?',
    answer: 'Yes, a sports doctor and physical therapist are present during all training hours to deal with any injuries.'
  },
  {
    question: 'What is the subscription cost?',
    answer: 'We offer multiple packages starting from 500 EGP monthly with discounts for quarterly and annual subscriptions. You can review the programs page for full details.'
  },
  {
    question: 'Are equipment and sportswear provided?',
    answer: 'Yes, each player receives a complete training kit and official match kit according to the selected subscription package.'
  },
  {
    question: 'Do players participate in tournaments and matches?',
    answer: 'Yes, we regularly participate in local tournaments and friendly matches with other clubs to give players competitive experience.'
  },
  {
    question: 'How can I register at the academy?',
    answer: 'You can register by visiting the club directly or contacting us through the contact page, and we will help you complete the registration procedures.'
  },
  {
    question: 'Do you offer individual training programs?',
    answer: 'Yes, we provide individual training sessions dedicated to players who want to develop specific skills with special follow-up from coaches.'
  }
];

export default function FAQPageEn() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <Navbar lang="en" />
      <main>
        {/* Hero */}
        <section
          className="relative min-h-[50vh] flex items-end overflow-hidden"
          style={{
            backgroundImage: 'url("/wp/wp-content/uploads/2023/09/IMG_7013-scaled.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/75 to-[#0C0C0F]/30" />
          
          <div className="relative z-10 px-6 md:px-11 pb-16 pt-36 max-w-4xl">
            <span className="text-white/50 font-[Shubbak] text-sm tracking-widest">
              [ FAQ ]
            </span>
            <h1 className="mt-4 font-[Shubbak] font-black text-4xl md:text-6xl text-white leading-tight">
              Answers to
              <br />
              <span className="text-[#AFFE3D]">Frequently Asked Questions</span>
            </h1>
            <p className="mt-6 font-[Shubbak] text-white/70 text-sm md:text-base leading-relaxed max-w-2xl">
              Here you will find detailed answers to the most common questions about MDA Academy.
            </p>
          </div>
        </section>

        {/* FAQ List */}
        <section className="bg-[#F5F5F5] py-20 px-6 md:px-11">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-start justify-between p-6 text-left hover:bg-[#F5F5F5]/50 transition-colors"
                  >
                    <span className="font-[Shubbak] font-bold text-lg text-[#0C0C0F] flex-1 pr-4">
                      {faq.question}
                    </span>
                    <span
                      className={'text-[#2A8754] font-[Shubbak] font-black text-2xl flex-shrink-0 transition-transform ' + (openIndex === index ? 'rotate-45' : '')}
                    >
                      +
                    </span>
                  </button>
                  
                  <div
                    className={'overflow-hidden transition-all duration-300 ' + (openIndex === index ? 'max-h-96' : 'max-h-0')}
                  >
                    <div className="px-6 pb-6 font-[Shubbak] text-sm text-[#0C0C0F]/70 leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#0C0C0F] py-20 px-6 md:px-11">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
            <h2 className="font-[Shubbak] font-black text-2xl md:text-3xl text-white leading-tight">
              Didn't find an answer to your question?
            </h2>
            <p className="font-[Shubbak] text-white/60 text-sm leading-relaxed max-w-xl">
              Contact us directly and our team will be happy to answer all your questions
            </p>
            <Link
              href="/en/contact-us"
              className="inline-flex items-center gap-3 bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm px-8 py-3.5 rounded-full hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>
      <Footer lang="en" />
    </>
  );
}
