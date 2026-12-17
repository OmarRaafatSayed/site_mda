interface TeamMember {
  id: string;
  nameAr: string;
  titleAr: string;
  bio: string | null;
  imageUrl: string | null;
  order: number;
  isActive: boolean;
}

interface TeamGridProps {
  members: TeamMember[];
}

export function TeamGrid({ members }: TeamGridProps) {
  // Filter active members and sort by order
  const activeMembers = members
    .filter(m => m.isActive)
    .sort((a, b) => a.order - b.order);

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

        {activeMembers.length === 0 ? (
          <div className="text-center py-12">
            <p className="font-[Shubbak] text-[#0C0C0F]/60">لا يوجد أعضاء فريق حالياً</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeMembers.map((member) => (
              <div
                key={member.id}
                className="bg-[#F5F5F5] rounded-xl p-8 flex flex-col gap-4 hover:bg-white hover:shadow-lg transition-all"
              >
                {member.imageUrl ? (
                  <div className="w-20 h-20 mx-auto mb-2">
                    <img
                      src={member.imageUrl}
                      alt={member.nameAr}
                      className="w-full h-full object-cover rounded-full border-4 border-white shadow-md"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 mx-auto mb-2 rounded-full bg-[#2A8754] flex items-center justify-center shadow-md">
                    <span className="font-[Shubbak] font-black text-3xl text-white">
                      {member.nameAr.charAt(0)}
                    </span>
                  </div>
                )}
                
                <div>
                  <h3 className="font-[Shubbak] font-bold text-xl text-[#0C0C0F] mb-2">
                    {member.nameAr}
                  </h3>
                  <p className="font-[Shubbak] font-bold text-sm text-[#2A8754] mb-3">
                    {member.titleAr}
                  </p>
                  {member.bio && (
                    <p className="font-[Shubbak] text-sm text-[#0C0C0F]/60 leading-relaxed">
                      {member.bio}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
