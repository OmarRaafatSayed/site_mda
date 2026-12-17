import Link from "next/link";

interface Program {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string | null;
  descriptionAr: string;
  descriptionEn: string | null;
  price: number;
  durationWeeks: number | null;
  sessionsPerWeek: number | null;
  totalSessions: number | null;
  imageUrl: string | null;
  icon: string | null;
  category: string;
  features: string[];
  isActive: boolean;
  order: number;
}

interface PricingSectionProps {
  programs: Program[];
}

export function PricingSection({ programs }: PricingSectionProps) {
  // Filter and sort active programs
  const activePrograms = programs
    .filter(p => p.isActive)
    .sort((a, b) => a.order - b.order);

  // Group programs by category
  const categoryOrder = { core: 0, pro: 1, elite: 2 };
  const sortedPrograms = activePrograms.sort((a, b) => {
    const categoryDiff = (categoryOrder[a.category as keyof typeof categoryOrder] ?? 999) - 
                        (categoryOrder[b.category as keyof typeof categoryOrder] ?? 999);
    if (categoryDiff !== 0) return categoryDiff;
    return a.order - b.order;
  });

  const getCategoryBadge = (category: string) => {
    const badges: Record<string, string> = {
      core: '',
      pro: 'الأكثر طلباً',
      elite: 'الأفضل قيمة'
    };
    return badges[category] || '';
  };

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
            {sortedPrograms.length === 0 ? (
              <div className="col-span-3 text-center py-12">
                <p className="font-[Shubbak] text-[#0C0C0F]/60">لا توجد برامج متاحة حالياً</p>
              </div>
            ) : (
              sortedPrograms.map((program) => {
                const badge = getCategoryBadge(program.category);
                const highlighted = program.category === 'pro';
                const getPeriodText = () => {
                  if (program.durationWeeks) {
                    if (program.durationWeeks === 1) return 'أسبوعياً';
                    if (program.durationWeeks === 4) return 'شهرياً';
                    if (program.durationWeeks === 12) return 'كل 3 أشهر';
                    if (program.durationWeeks === 52) return 'سنوياً';
                    return `${program.durationWeeks} أسبوع`;
                  }
                  return '';
                };

                return (
                  <div
                    key={program.id}
                    className={`relative bg-white rounded-2xl p-8 flex flex-col ${
                      highlighted ? 'ring-2 ring-[#2A8754] shadow-xl' : 'shadow-sm'
                    }`}
                  >
                    {badge && (
                      <div className="absolute -top-3 right-6 bg-[#2A8754] text-white px-4 py-1 rounded-full text-xs font-[Shubbak] font-bold">
                        {badge}
                      </div>
                    )}
                    
                    <div className="mb-6">
                      <h3 className="font-[Shubbak] font-bold text-xl text-[#0C0C0F] mb-4">{program.titleAr}</h3>
                      <div className="mb-2">
                        <span className="font-[Shubbak] font-black text-4xl text-[#2A8754]">
                          {program.price.toLocaleString('ar-EG')}
                        </span>
                        <span className="font-[Shubbak] text-base text-[#0C0C0F]/60 mr-2">جنيه</span>
                      </div>
                      {getPeriodText() && (
                        <p className="font-[Shubbak] text-sm text-[#0C0C0F]/50">{getPeriodText()}</p>
                      )}
                    </div>

                    <ul className="space-y-3 mb-8 flex-grow">
                      {program.features.length > 0 ? (
                        program.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2A8754] mt-2 flex-shrink-0" />
                            <span className="font-[Shubbak] text-sm text-[#0C0C0F]/70">{feature}</span>
                          </li>
                        ))
                      ) : (
                        <li className="flex items-start gap-2">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2A8754] mt-2 flex-shrink-0" />
                          <span className="font-[Shubbak] text-sm text-[#0C0C0F]/70">{program.descriptionAr}</span>
                        </li>
                      )}
                    </ul>

                    <Link
                      href="/contact-us"
                      className={`block text-center font-[Shubbak] font-bold text-sm py-3 rounded-full transition-colors ${
                        highlighted
                          ? 'bg-[#2A8754] text-white hover:bg-[#AFFE3D] hover:text-[#0C0C0F]'
                          : 'bg-[#BEB9A5] text-[#0C0C0F] hover:bg-[#2A8754] hover:text-white'
                      }`}
                    >
                      اشترك الآن
                    </Link>
                  </div>
                );
              })
            )}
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
