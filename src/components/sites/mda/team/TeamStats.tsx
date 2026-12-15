export function TeamStats() {
  const stats = [
    { number: '15+', label: 'سنة خبرة متوسطة' },
    { number: '8', label: 'مدربين معتمدين' },
    { number: '200+', label: 'لاعب تم تدريبهم' }
  ];

  return (
    <section className="bg-[#2A8754] py-20 px-6 md:px-11">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-[Shubbak] font-black text-5xl md:text-6xl text-white mb-3">
                {stat.number}
              </div>
              <p className="font-[Shubbak] text-lg text-white/90">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
