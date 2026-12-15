import Link from "next/link";

export function PricingSection() {
  const pricingPlans = [
    {
      title: 'اشتراك شهري',
      price: '500',
      period: 'شهرياً',
      features: [
        'تدريب يومي متخصص',
        'متابعة فردية',
        'استخدام المرافق',
        'تقييم شهري'
      ],
      highlighted: false
    },
    {
      title: 'اشتراك ربع سنوي',
      price: '1,350',
      period: 'كل 3 أشهر',
      features: [
        'تدريب يومي متخصص',
        'طقم تدريب كامل',
        'متابعة طبية دورية',
        'مواصلات متاحة',
        'خصم 10%'
      ],
      badge: 'الأكثر طلباً',
      highlighted: true
    },
    {
      title: 'اشتراك سنوي',
      price: '4,800',
      period: 'سنوياً',
      features: [
        'جميع المزايا السابقة',
        'طقم كامل (تدريب + مباريات)',
        'متابعة طبية شاملة',
        'مواصلات مضمونة',
        'أولوية التسجيل',
        'خصم 20%'
      ],
      highlighted: false
    }
  ];

  const includedFeatures = [
    {
      number: '01',
      title: 'تدريب يومي',
      description: 'برنامج تدريبي متكامل 5 أيام أسبوعياً مع مدربين معتمدين'
    },
    {
      number: '02',
      title: 'طقم كامل',
      description: 'طقم تدريب احترافي وطقم مباريات رسمي لجميع اللاعبين'
    },
    {
      number: '03',
      title: 'متابعة طبية',
      description: 'فريق طبي متخصص متواجد في جميع التدريبات والمباريات'
    },
    {
      number: '04',
      title: 'مواصلات',
      description: 'خدمة نقل آمنة من وإلى مناطق محددة بالقاهرة'
    }
  ];

  return (
    <>
      {/* Pricing Cards */}
      <section className="bg-[#F5F5F5] py-20 px-6 md:px-11">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#0C0C0F]/40 font-[Shubbak] text-sm tracking-widest">
              [ خطط الاشتراك ]
            </span>
            <h2 className="mt-4 font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F]">
              اختر الباقة التي تناسب أهدافك
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl p-8 flex flex-col ${
                  plan.highlighted ? 'ring-2 ring-[#2A8754] shadow-xl' : 'shadow-sm'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 right-6 bg-[#2A8754] text-white px-4 py-1 rounded-full text-xs font-[Shubbak] font-bold">
                    {plan.badge}
                  </div>
                )}
                
                <div className="mb-6">
                  <h3 className="font-[Shubbak] font-bold text-xl text-[#0C0C0F] mb-4">{plan.title}</h3>
                  <div className="mb-2">
                    <span className="font-[Shubbak] font-black text-4xl text-[#2A8754]">{plan.price}</span>
                    <span className="font-[Shubbak] text-base text-[#0C0C0F]/60 mr-2">جنيه</span>
                  </div>
                  <p className="font-[Shubbak] text-sm text-[#0C0C0F]/50">{plan.period}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2A8754] mt-2 flex-shrink-0" />
                      <span className="font-[Shubbak] text-sm text-[#0C0C0F]/70">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact-us"
                  className={`block text-center font-[Shubbak] font-bold text-sm py-3 rounded-full transition-colors ${
                    plan.highlighted
                      ? 'bg-[#2A8754] text-white hover:bg-[#AFFE3D] hover:text-[#0C0C0F]'
                      : 'bg-[#BEB9A5] text-[#0C0C0F] hover:bg-[#2A8754] hover:text-white'
                  }`}
                >
                  اشترك الآن
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-white py-20 px-6 md:px-11">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <span className="text-[#0C0C0F]/40 font-[Shubbak] text-sm tracking-widest">
              [ ما يشمله الاشتراك ]
            </span>
            <h2 className="mt-4 font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F]">
              مزايا وخدمات متكاملة
            </h2>
          </div>

          <div className="flex flex-col gap-10">
            {includedFeatures.map((f, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row gap-4 md:gap-8 items-start"
              >
                <span className="shrink-0 w-12 h-12 rounded-full bg-[#0C0C0F] text-[#AFFE3D] font-[Shubbak] font-black text-lg flex items-center justify-center">
                  {f.number}
                </span>
                <div>
                  <h3 className="font-[Shubbak] font-bold text-lg text-[#0C0C0F] mb-2">
                    {f.title}
                  </h3>
                  <p className="font-[Shubbak] text-sm text-[#0C0C0F]/60 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
