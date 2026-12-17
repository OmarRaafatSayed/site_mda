"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  { label: "الكل", value: "الكل" },
  { label: "أخبار", value: "news" },
  { label: "مقالات", value: "magazine" },
  { label: "تدريب", value: "training" },
  { label: "تغذية", value: "nutrition" },
  { label: "صحة", value: "health" },
  { label: "بطولات", value: "tournaments" },
  { label: "مقابلات", value: "interviews" },
];

export function CategoriesFilter({ currentCategory }: { currentCategory?: string }) {
  const pathname = usePathname();
  const activeCategory = currentCategory || "الكل";

  return (
    <div className="overflow-x-auto pb-2 -mx-6 px-6">
      <div className="flex gap-3 min-w-max">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.value;
          const href = cat.value === "الكل" ? pathname : `${pathname}?category=${cat.value}`;

          return (
            <Link
              key={cat.value}
              href={href}
              className={`
                px-6 py-2 rounded-full font-[Shubbak] font-bold text-sm whitespace-nowrap transition-all
                ${
                  isActive
                    ? "bg-[#2d8a4e] text-white shadow-md"
                    : "bg-white text-[#6B7280] border border-[#0C0C0F]/20 hover:border-[#2d8a4e] hover:text-[#2d8a4e]"
                }
              `}
            >
              {cat.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
