'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'ما هي الفئات العمرية المقبولة في الأكاديمية؟',
    answer: 'نستقبل اللاعبين من سن 6 سنوات حتى 18 سنة، مقسمين لفئات عمرية مختلفة لضمان التدريب المناسب.'
  },
  {
    question: 'هل يوفر النادي مواصلات للاعبين؟',
    answer: 'نعم، نوفر خدمة مواصلات يومية من وإلى مناطق محددة لتسهيل وصول اللاعبين للتدريبات.'
  },
  {
    question: 'ما هي مواعيد التدريب؟',
    answer: 'التدريبات تقام 5 أيام أسبوعياً (من الأحد للخميس) في الفترة المسائية من 4 عصراً حتى 8 مساءً.'
  },
  {
    question: 'هل يمكن تجربة التدريب قبل الاشتراك؟',
    answer: 'نعم، نوفر حصة تجريبية مجانية لولي الأمر واللاعب لمعرفة مستوى الأكاديمية قبل الالتزام.'
  },
  {
    question: 'هل يوجد طاقم طبي متخصص؟',
    answer: 'نعم، يتواجد طبيب رياضي وأخصائي علاج طبيعي خلال جميع ساعات التدريب للتعامل مع أي إصابات.'
  },
  {
    question: 'ما هي تكلفة الاشتراك؟',
    answer: 'نوفر باقات متعددة تبدأ من 500 جنيه شهرياً مع خصومات للاشتراكات الربع سنوية والسنوية. يمكنك مراجعة صفحة البرامج للتفاصيل الكاملة.'
  },
  {
    question: 'هل يتم توفير الأدوات والملابس الرياضية؟',
    answer: 'نعم، يحصل كل لاعب على طقم تدريب كامل وطقم مباريات رسمي حسب باقة الاشتراك المختارة.'
  },
  {
    question: 'هل يشارك اللاعبون في بطولات ومباريات؟',
    answer: 'نعم، نشارك بشكل دوري في البطولات المحلية والودية مع أندية أخرى لإكساب اللاعبين الخبرة التنافسية.'
  },
  {
    question: 'كيف يمكن التسجيل في الأكاديمية؟',
    answer: 'يمكن التسجيل من خلال زيارة النادي مباشرة أو التواصل معنا عبر صفحة الاتصال، وسنساعدك في إكمال إجراءات التسجيل.'
  },
  {
    question: 'هل تقدمون برامج تدريبية فردية؟',
    answer: 'نعم، نوفر جلسات تدريب فردية مخصصة للاعبين الراغبين في تطوير مهارات معينة بمتابعة خاصة من المدربين.'
  }
];

export function FAQList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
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
                  className={`text-[#2A8754] font-[Shubbak] font-black text-2xl flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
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
  );
}
