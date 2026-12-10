import Image from "next/image";

const partners = [
  {
    src: "/wp/wp-content/uploads/2025/01/mint-blue.svg",
    alt: "Mint Blue",
    width: 46,
    height: 46,
  },
  {
    src: "/wp/wp-content/uploads/2025/01/oryxa-digital-services-logo-horizontal-white.svg",
    alt: "Oryxa Digital Services",
    width: 180,
    height: 46,
  },
];

export function PartnersSection() {
  return (
    <section className="bg-[#0C0C0F] py-16 px-6 md:px-11">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <h5 className="font-[Shubbak] font-bold text-white text-xl shrink-0">
          شركائنا
        </h5>
        <div className="flex items-center gap-10 flex-wrap">
          {partners.map((p) => (
            <Image
              key={p.alt}
              src={p.src}
              alt={p.alt}
              width={p.width}
              height={p.height}
              className="opacity-80 hover:opacity-100 transition-opacity"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
