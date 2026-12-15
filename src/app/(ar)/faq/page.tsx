"use client";

import type { Metadata } from "next";
import { useState } from 'react';
import Link from "next/link";
import { Navbar } from '@/components/sites/mda/Navbar';
import { Footer } from '@/components/sites/mda/Footer';

const faqs = [
  {
    question: 'ما هي الفئات العمرية المقبولة في الأكاديمية',
    answer: 'نستقبل اللاعبين من سن 6 سنوات حتى 18 سنة مقسمين لفئات عمرية مختلفة لضمان التدريب المناسب.'
  },
  {
    question: 'هل يوفر النادي مواصلات للاعبين',
    answer: 'نعم نوفر خدمة مواصلات يومية من وإلى مناطق محددة لتسهيل وصول اللاعبين للتدريبات.'
  },
  {
    question: 'ما هي مواعيد التدريب',
    answer: 'التدريبات تقام 5 أيام أسبوعيا (من الأحد للخميس) في الفترة المسائية من 4 عصرا حتى 8 مساء.'
  },
  {
    question: 'هل يمكن تجربة التدريب قبل الاشتراك',
    answer: 'نعم نوفر حصة تجريبية مجانية لولي الأمر واللاعب لمعرفة مستوى الأكاديمية قبل الالتزام.'
  },
  {
    question: 'هل يوجد طاقم طبي متخصص',
    answer: 'نعم يتواجد طبيب رياضي وأخصائي علاج طبيعي خلال جميع ساعات التدريب للتعامل مع أي إصابات.'
  },
  {
    question: 'ما هي تكلفة الاشتراك',
    answer: 'نوفر باقات متعددة تبدأ من 500 جنيه شهريا مع خصومات للاشتراكات الربع سنوية والسنوية. يمكنك مراجعة صفحة البرامج للتفاصيل الكاملة.'
  },
  {
    question: 'هل يتم توفير الأدوات والملابس الرياضية',
    answer: 'نعم يحصل كل لاعب على طقم تدريب كامل وطقم مباريات رسمي حسب باقة الاشتراك المختارة.'
  },
  {
    question: 'هل يشارك اللاعبون في بطولات ومباريات',
    answer: 'نعم نشارك بشكل دوري في البطولات المحلية والودية مع أندية أخرى لإكساب اللاعبين الخبرة التنافسية.'
  },
  {
    question: 'كيف يمكن التسجيل في الأكاديمية',
    answer: 'يمكن التسجيل من خلال زيارة النادي مباشرة أو التواصل معنا عبر صفحة الاتصال وسنساعدك في إكمال إجراءات التسجيل.'
  },
  {
    question: 'هل تقدمون برامج تدريبية فردية',
    answer: 'نعم نوفر جلسات تدريب فردية مخصصة للاعبين الراغبين في تطوير مهارات معينة بمتابعة خاصة من المدربين.'
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <Navbar />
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
              [ الأسئلة الشائعة ]
            </span>
            <h1 className="mt-4 font-[Shubbak] font-black text-4xl md:text-6xl text-white leading-tight">
              إجابات على
              <br />
              <span className="text-[#AFFE3D]">أكثر الأسئلة شيوعا</span>
            </h1>
            <p className="mt-6 font-[Shubbak] text-white/70 text-sm md:text-base leading-relaxed max-w-2xl">
              هنا ستجد إجابات مفصلة على الأسئلة الأكثر شيوعا حول أكاديمية MDA.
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
                    className="w-full flex items-start justify-between p-6 text-right hover:bg-[#F5F5F5]/50 transition-colors"
                  >
                    <span className="font-[Shubbak] font-bold text-lg text-[#0C0C0F] flex-1 pl-4">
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
              لم تجد إجابة لسؤالك
            </h2>
            <p className="font-[Shubbak] text-white/60 text-sm leading-relaxed max-w-xl">
              تواصل معنا مباشرة وسيسعد فريقنا بالإجابة على جميع استفساراتك
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-3 bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm px-8 py-3.5 rounded-full hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
            >
              تواصل معنا
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
