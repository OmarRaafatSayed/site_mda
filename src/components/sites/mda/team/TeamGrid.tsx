const teamMembers = [
  {
    name: 'الكابتن أحمد محمد',
    role: 'المدير الفني',
    bio: 'مدرب معتمد من الاتحاد المصري، خبرة 15 عاماً في تدريب الفئات العمرية',
  },
  {
    name: 'الكابتن محمد علي',
    role: 'مدرب حراس المرمى',
    bio: 'حارس مرمى سابق في الدوري المصري، متخصص في تطوير مهارات حراس المرمى',
  },
  {
    name: 'الكابتن خالد حسن',
    role: 'أخصائي اللياقة البدنية',
    bio: 'خبير لياقة بدنية معتمد، متخصص في برامج التكييف البدني للناشئين',
  },
  {
    name: 'د. عمر السيد',
    role: 'الطبيب الرياضي',
    bio: 'طبيب رياضي متخصص في إصابات الملاعب وإعادة التأهيل',
  },
  {
    name: 'الكابتن يوسف إبراهيم',
    role: 'مدرب المهارات الفنية',
    bio: 'لاعب سابق في الدوري الممتاز، متخصص في تطوير المهارات الفردية',
  },
  {
    name: 'الأستاذ حسام عبدالله',
    role: 'المشرف الإداري',
    bio: 'مسؤول عن التنسيق الإداري والتواصل مع أولياء الأمور',
  }
];

export function TeamGrid() {
  return (
    <section className="bg-white py-20 px-6 md:px-11">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <span className="text-[#0C0C0F]/40 font-[Shubbak] text-sm tracking-widest">
            [ أعضاء الفريق ]
          </span>
          <h2 className="mt-4 font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F]">
            تعرف على فريقنا
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-[#F5F5F5] rounded-xl p-8 flex flex-col gap-4 hover:bg-white hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-full bg-[#2A8754] flex items-center justify-center">
                  <span className="font-[Shubbak] font-black text-2xl text-white">
                    {index + 1}
                  </span>
                </div>
              </div>
              
              <div>
                <h3 className="font-[Shubbak] font-bold text-xl text-[#0C0C0F] mb-2">
                  {member.name}
                </h3>
                <p className="font-[Shubbak] font-bold text-sm text-[#2A8754] mb-3">
                  {member.role}
                </p>
                <p className="font-[Shubbak] text-sm text-[#0C0C0F]/60 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
