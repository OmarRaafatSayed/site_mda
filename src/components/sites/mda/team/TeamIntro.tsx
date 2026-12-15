import Image from "next/image";

export function TeamIntro() {
  return (
    <section className="bg-[#F5F5F5] py-20 px-6 md:px-11">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Image */}
        <div className="relative">
          <Image
            src="/wp/wp-content/uploads/2024/11/rex-football-club-training.jpeg"
            alt="فريق التدريب"
            width={1280}
            height={711}
            className="w-full rounded-2xl object-cover"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-6">
          <span className="text-[#0C0C0F]/40 font-[Shubbak] text-sm tracking-widest">
            [ خبرة ومؤهلات احترافية ]
          </span>
          <h2 className="font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F] leading-tight">
            <span>كل عضو في فريقنا </span>
            <br />
            <span className="text-[#2A8754]">يمتلك خبرة واسعة</span>
          </h2>
          <p className="font-[Shubbak] text-[#0C0C0F]/70 text-base leading-relaxed">
            جهازنا الفني يضم مدربين معتمدين من الاتحاد المصري، أطباء رياضيين متخصصين، وخبراء لياقة بدنية. 
            كل عضو يحمل مؤهلات احترافية ويمتلك سنوات من الخبرة في تطوير الناشئين وصقل مواهبهم.
          </p>
        </div>

      </div>
    </section>
  );
}
