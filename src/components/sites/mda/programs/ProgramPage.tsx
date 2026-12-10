import Link from "next/link";

export interface ProgramFeature {
  title: string;
  text: string;
}

interface ProgramPageProps {
  /** Small label shown above the title */
  label: string;
  /** Main title (can be two lines) */
  titleA: string;
  titleB?: string;
  /** Intro paragraph under the title */
  intro: string;
  /** Section heading above the features list */
  featuresTitle: string;
  features: ProgramFeature[];
  /** CTA text + link */
  ctaText: string;
  ctaSub?: string;
  ctaButton: string;
  ctaHref?: string;
}

export function ProgramPage({
  label,
  titleA,
  titleB,
  intro,
  featuresTitle,
  features,
  ctaText,
  ctaSub,
  ctaButton,
  ctaHref = "/contact-us",
}: ProgramPageProps) {
  return (
    <main>
      {/* Hero */}
      <section
        className="relative min-h-[50vh] flex items-end overflow-hidden"
        style={{
          backgroundImage: `url("/wp/wp-content/uploads/2025/01/rex-football-club-bottle.jpeg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/75 to-[#0C0C0F]/30" />
        <div className="relative z-10 px-6 md:px-11 pb-16 pt-36 max-w-4xl">
          <span className="text-white/50 font-[Shubbak] text-sm tracking-widest">
            [ {label} ]
          </span>
          <h1 className="mt-4 font-[Shubbak] font-black text-4xl md:text-6xl text-white leading-tight">
            {titleA}
            {titleB && (
              <>
                <br />
                <span className="text-[#AFFE3D]">{titleB}</span>
              </>
            )}
          </h1>
          <p className="mt-6 font-[Shubbak] text-white/70 text-sm md:text-base leading-relaxed max-w-2xl">
            {intro}
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-[#F5F5F5] py-24 px-6 md:px-11">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Shubbak] font-black text-3xl md:text-4xl text-[#0C0C0F] mb-14">
            {featuresTitle}
          </h2>

          <div className="flex flex-col gap-10">
            {features.map((f, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row gap-4 md:gap-8 items-start"
              >
                <span className="shrink-0 w-12 h-12 rounded-full bg-[#0C0C0F] text-[#AFFE3D] font-[Shubbak] font-black text-lg flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-[Shubbak] font-bold text-lg text-[#0C0C0F] mb-2">
                    {f.title}
                  </h3>
                  <p className="font-[Shubbak] text-sm text-[#0C0C0F]/60 leading-relaxed">
                    {f.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0C0C0F] py-20 px-6 md:px-11">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="font-[Shubbak] font-black text-2xl md:text-3xl text-white leading-tight">
            {ctaText}
          </h2>
          {ctaSub && (
            <p className="font-[Shubbak] text-white/60 text-sm leading-relaxed max-w-xl">
              {ctaSub}
            </p>
          )}
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-3 bg-[#2A8754] text-white font-[Shubbak] font-bold text-sm px-8 py-3.5 rounded-full hover:bg-[#AFFE3D] hover:text-[#0C0C0F] transition-colors"
          >
            {ctaButton}
          </Link>
        </div>
      </section>
    </main>
  );
}
