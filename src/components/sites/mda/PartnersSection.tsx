import Image from "next/image";

const partners = [
  { src: "/wp/wp-content/uploads/2025/01/mint-blue.svg", alt: "منت بلو", width: 46, height: 46 },
  { src: "/wp/wp-content/uploads/2025/01/oryxa-digital-services-logo-horizontal-white.svg", alt: "Onyxa Digital Services", width: 180, height: 46 },
];

const labels = {
  ar: "شركائنا",
  en: "Clients",
} as const;

export function PartnersSection({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
  
  // Repeat partners 3 times for visual balance
  const repeatedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="bg-[#0a0a0a] py-16 px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-center gap-16 flex-wrap">
        {/* Title */}
        <h5 
          className="font-[Shubbak] font-bold text-2xl shrink-0"
          style={{ color: "#c9c5b2" }}
        >
          {labels[lang]}
        </h5>
        
        {/* Logos */}
        <div className="flex items-center gap-12 flex-wrap justify-center">
          {repeatedPartners.map((p, index) => (
            <Image
              key={`${p.alt}-${index}`}
              src={p.src}
              alt={p.alt}
              width={p.width}
              height={p.height}
              className="opacity-90 hover:opacity-100 transition-opacity"
              style={{ 
                height: "48px",
                width: "auto",
                filter: "brightness(0) invert(1)"
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
