interface Coach {
  name: string;
  role: string;
}

interface CoachesSectionProps {
  coaches: Coach[];
}

export function CoachesSection({ coaches }: CoachesSectionProps) {
  return (
    <section className="bg-[#F5F5F5] py-16 px-6 md:px-11">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F] mb-10">
          الكباتن
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {coaches.map((c) => (
            <div
              key={c.name}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:scale-[1.03] transition-all duration-300"
            >
              {/* Image placeholder */}
              <div className="h-[180px] bg-[#0C0C0F] relative overflow-hidden flex items-end justify-center">
                <div className="absolute inset-0 bg-gradient-to-b from-[#2A8754]/10 to-transparent" />
                {/* Silhouette */}
                <div className="relative z-10 mb-0 opacity-25 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#BEB9A5] mb-1" />
                  <div className="w-16 h-20 rounded-t-3xl bg-[#BEB9A5]" />
                </div>
              </div>

              {/* Info */}
              <div className="bg-[#0C0C0F] px-3 py-3 text-center">
                <h3 className="font-[Shubbak] font-semibold text-white text-sm">{c.name}</h3>
                <p className="font-[Shubbak] text-[#BEB9A5] text-xs mt-0.5">{c.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
