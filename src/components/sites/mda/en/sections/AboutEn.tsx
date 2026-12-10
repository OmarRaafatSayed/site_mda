import Image from "next/image";

export function AboutEn() {
  return (
    <section id="explore" className="bg-[#F5F5F5] py-24 px-6 md:px-11">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div className="flex flex-col gap-6 order-2 md:order-1">
          <span className="text-[#0C0C0F]/50 font-[Shubbak] text-sm tracking-widest">
            [ WON&apos;T STOP ]
          </span>
          <h2 className="font-[Shubbak] font-black text-4xl md:text-5xl leading-tight text-[#0C0C0F]">
            <span>Welcome to our </span>
            <span className="text-[#2A8754]">MDA world.</span>
          </h2>
          <p className="font-[Shubbak] text-base text-[#0C0C0F]/70 leading-relaxed max-w-md">
            Talent is not just in your leg; true talent lies in your
            <span className="text-[#2A8754] font-bold"> DISCIPLINE</span> ...
            so DISCIPLINE comes first, then everything.
          </p>
          <p className="font-[Shubbak] text-sm text-[#0C0C0F]/50 leading-relaxed max-w-md">
            ** Know more about Mda Club join conditions.
          </p>
        </div>

        {/* Image */}
        <div className="relative order-1 md:order-2">
          <Image
            src="/wp/wp-content/uploads/2024/11/rex-football-club-training.jpeg"
            alt="MDA training"
            width={1280}
            height={711}
            className="w-full rounded-2xl object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>

      {/* Join panel */}
      <div
        id="join-panel"
        className="mt-24 max-w-lg mx-auto bg-[#0C0C0F] rounded-3xl p-8 flex flex-col gap-6"
      >
        <h3 className="font-[Shubbak] font-black text-2xl text-white leading-snug">
          Be a Mdawy, <span className="text-[#AFFE3D]">Join Mda Club Now! ⚽</span>
        </h3>
        <form className="flex flex-col gap-4">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="First name"
              className="flex-1 bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
            />
            <input
              type="text"
              placeholder="Last name"
              className="flex-1 bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
            />
          </div>
          <input
            type="email"
            placeholder="Email"
            className="bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
          />
          <input
            type="tel"
            placeholder="Phone"
            className="bg-transparent border-b border-white/30 text-white font-[Shubbak] text-sm py-2 outline-none placeholder:text-white/40 focus:border-[#2A8754] transition-colors"
          />
          <button
            type="submit"
            className="mt-2 bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm py-3 rounded-full hover:bg-[#BEB9A5] hover:text-[#0C0C0F] transition-colors"
          >
            Apply now!
          </button>
        </form>
      </div>
    </section>
  );
}
