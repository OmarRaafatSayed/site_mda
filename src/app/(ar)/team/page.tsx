import type { Metadata } from "next";
import { Navbar } from "@/components/sites/mda/Navbar";
import { Footer } from "@/components/sites/mda/Footer";
import { prisma } from "@/lib/prisma";
import { User } from "lucide-react";

export const metadata: Metadata = {
  title: "الفريق — مدى",
  description: "قادة الملعب - فريق محترف من المدربين والمتخصصين",
};

export const revalidate = 60;
export const dynamic = "force-dynamic";

export default async function TeamPage() {
  const members = await prisma.team_members.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });

  const captain = members[0]; // order = 0
  const coaches = members.slice(1);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAFAFA]">
        {/* Hero Section */}
        <section
          className="relative min-h-[60vh] flex items-end overflow-hidden"
          style={{
            backgroundImage: `url("/wp/wp-content/uploads/2024/11/rex-football-club-team.jpeg")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/75 to-[#0C0C0F]/30" />
          
          <div className="relative z-10 px-6 md:px-11 pb-16 pt-36 max-w-4xl">
            <span className="text-white/50 font-[Shubbak] text-sm tracking-widest">
              [ الفريق ]
            </span>
            <h1 className="mt-4 font-[Shubbak] font-black text-4xl md:text-6xl text-white leading-tight">
              قادة الملعب
              <br />
              <span className="text-[#AFFE3D]">فريق من المحترفين</span>
            </h1>
            <p className="mt-6 font-[Shubbak] text-white/70 text-sm md:text-base leading-relaxed max-w-2xl">
              مدربون ومتخصصون ذوو خبرة واسعة في تطوير المواهب وصناعة الأبطال
            </p>
          </div>
        </section>

        {/* Featured Captain */}
        {captain && (
          <section className="py-20 px-6 bg-white">
            <div className="max-w-6xl mx-auto">
              <div className="bg-gradient-to-br from-[#2d8a4e] via-[#246d3d] to-[#1a5c34] rounded-3xl overflow-hidden shadow-2xl">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                    {captain.imageUrl ? (
                      <img
                        src={captain.imageUrl}
                        alt={captain.nameAr}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#2d8a4e]/20 flex items-center justify-center">
                        <div className="w-48 h-48 rounded-full bg-white/20 flex items-center justify-center">
                          <span className="text-white text-8xl font-black">
                            {captain.nameAr.charAt(0)}
                          </span>
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-12 flex flex-col justify-center text-white">
                    <div className="inline-block mb-4">
                      <span className="bg-[#a5fe3d] text-[#0C0C0F] px-6 py-2 rounded-full text-sm font-[Shubbak] font-black">
                        القائد
                      </span>
                    </div>

                    <h2 className="font-[Shubbak] font-black text-4xl md:text-5xl leading-tight mb-4">
                      {captain.nameAr}
                    </h2>

                    <p className="text-[#a5fe3d] font-[Shubbak] text-xl font-bold mb-6">
                      {captain.titleAr}
                    </p>

                    {captain.bio && (
                      <p className="font-[Shubbak] text-white/90 leading-relaxed text-lg">
                        {captain.bio}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Coaches Grid */}
        {coaches.length > 0 && (
          <section className="py-20 px-6 bg-[#FAFAFA]">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-[Shubbak] font-black text-[#0C0C0F] mb-4">
                  الجهاز الفني
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[#2d8a4e] to-[#a5fe3d] rounded-full mx-auto"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {coaches.map((member, idx) => (
                  <div
                    key={member.id}
                    className="group bg-white rounded-2xl overflow-hidden border border-[#0C0C0F]/10 hover:border-[#2d8a4e]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Image */}
                    <div className="relative h-72 overflow-hidden">
                      {member.imageUrl ? (
                        <img
                          src={member.imageUrl}
                          alt={member.nameAr}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#2d8a4e]/20 flex items-center justify-center">
                          <div className="w-32 h-32 rounded-full bg-[#2d8a4e] flex items-center justify-center">
                            <span className="text-white text-5xl font-black">
                              {member.nameAr.charAt(0)}
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                      {/* Badge */}
                      <div className="absolute top-4 right-4">
                        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <span className="text-white font-[Shubbak] font-black text-sm">
                            {idx + 1}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="font-[Shubbak] font-black text-xl text-[#0C0C0F] mb-2 group-hover:text-[#2d8a4e] transition-colors">
                        {member.nameAr}
                      </h3>
                      <p className="text-[#2d8a4e] font-[Shubbak] font-bold mb-3">
                        {member.titleAr}
                      </p>
                      {member.bio && (
                        <p className="text-[#6B7280] font-[Shubbak] text-sm leading-relaxed line-clamp-3">
                          {member.bio}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Empty State */}
        {members.length === 0 && (
          <section className="py-20 px-6">
            <div className="max-w-2xl mx-auto text-center">
              <User className="w-20 h-20 text-[#0C0C0F]/20 mx-auto mb-6" />
              <h3 className="text-2xl font-[Shubbak] font-bold text-[#0C0C0F] mb-4">
                قريباً
              </h3>
              <p className="text-[#6B7280] font-[Shubbak]">
                جاري العمل على إضافة أعضاء الفريق
              </p>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
