import type { Metadata } from "next";
import { Navbar }         from "@/components/sites/mda/Navbar";
import { Footer }         from "@/components/sites/mda/Footer";
import { TeamHero }       from "@/components/sites/mda/first-team/TeamHero";
import { TeamSection }    from "@/components/sites/mda/first-team/TeamSection";
import { CoachesSection } from "@/components/sites/mda/first-team/CoachesSection";

export const metadata: Metadata = {
  title: "الفريق الأول — MDA Football Club",
  description: "تعرّف على لاعبي وكوادر نادي مدى لكرة القدم",
};

export default function FirstTeamPage() {
  return (
    <>
      <Navbar />
      <main>
        <TeamHero />
        <TeamSection
          title="حراس المرمى"
          players={[
            { number: 1,  name: "Courtois", role: "Goalkeeper" },
            { number: 13, name: "Lunin",    role: "Goalkeeper" },
            { number: 25, name: "Kepa",     role: "Goalkeeper" },
          ]}
        />
        <TeamSection
          title="المدافعين"
          dark
          players={[
            { number: 4,  name: "سيرجيو",   role: "مدافع" },
            { number: 5,  name: "رافاييل",  role: "مدافع" },
            { number: 2,  name: "كارفاخال", role: "مدافع" },
            { number: 12, name: "مارسيلو",  role: "مدافع" },
          ]}
        />
        <TeamSection
          title="منتصف الملعب"
          players={[
            { number: 8,  name: "كروس",      role: "لاعب وسط" },
            { number: 10, name: "مودريتش",   role: "لاعب وسط" },
            { number: 14, name: "كاسيميرو",  role: "لاعب وسط" },
            { number: 15, name: "فالفيردي",  role: "لاعب وسط" },
            { number: 12, name: "كامافينجا", role: "لاعب وسط" },
            { number: 18, name: "تشواميني",  role: "لاعب وسط" },
          ]}
        />
        <TeamSection
          title="المهاجمين"
          dark
          players={[
            { number: 9,  name: "بنزيمة",   role: "مهاجم" },
            { number: 7,  name: "فينيسيوس", role: "مهاجم" },
            { number: 11, name: "رودريغو",  role: "مهاجم" },
            { number: 21, name: "أسينسيو",  role: "مهاجم" },
            { number: 23, name: "هازارد",   role: "مهاجم" },
            { number: 24, name: "ماريانو",  role: "مهاجم" },
          ]}
        />
        <CoachesSection
          coaches={[
            { name: "أنشيلوتي",    role: "المدير الفني" },
            { name: "د. أنشيلوتي", role: "مساعد المدرب" },
            { name: "ماوري",       role: "مدرب اللياقة" },
            { name: "لوبيز",       role: "مدرب حراس المرمى" },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
