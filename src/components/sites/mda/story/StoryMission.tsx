import Image from "next/image";

const missions = [
  {
    icon: "/wp/wp-content/uploads/2024/04/icon-4.svg",
    text: "تدريب وتأهيل اللاعب بمعايير عالمية من خلال إعداد كروي شامل.",
  },
  {
    icon: "/wp/wp-content/uploads/2024/04/icon-3.svg",
    text: "تدريبات اللياقة البدنية للاعبين لتعزيز القوة والقدرة على التحمل البدني.",
  },
  {
    icon: "/wp/wp-content/uploads/2024/10/footballer_1909621.svg",
    text: "تنمية عقلية وثقافة اللاعب لتعزيز العزيمة والقدرة على الصمود في مواجهة التحديات المختلفة.",
  },
  {
    icon: "/wp/wp-content/uploads/2024/04/icon-7.svg",
    text: "إعداد شامل لجميع جوانب التطور الشخصي، المهني والنفسي للاعب.",
  },
];

export function StoryMission() {
  return (
    <section className="bg-[#0C0C0F] py-24 px-6 md:px-11">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-[Shubbak] font-black text-3xl md:text-4xl text-white mb-14">
          مهمتنا
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {missions.map((m, i) => (
            <div
              key={i}
              className="bg-[#1a1a1a] rounded-2xl p-7 flex flex-col gap-5 hover:bg-[#2A8754]/20 transition-colors duration-300"
            >
              <Image
                src={m.icon}
                alt=""
                width={56}
                height={56}
                className="w-12 h-12 object-contain"
              />
              <p className="font-[Shubbak] text-white/80 text-sm leading-relaxed">
                {m.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
