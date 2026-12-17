"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents({ content }: { content: string }) {
  const [headings, setHeadings] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    // Extract headings from content
    const lines = content.split("\n");
    const tocItems: TOCItem[] = [];
    let headingIndex = 0;

    lines.forEach((line) => {
      if (line.startsWith("##")) {
        const level = line.startsWith("###") ? 3 : 2;
        const text = line.replace(/^#{2,3}\s*/, "").trim();
        const id = `heading-${headingIndex}`;
        tocItems.push({ id, text, level });
        headingIndex++;
      }
    });

    setHeadings(tocItems);
  }, [content]);

  useEffect(() => {
    // Track scroll position to highlight active heading
    const handleScroll = () => {
      const headingElements = headings.map((h) => document.getElementById(h.id));
      
      for (let i = headingElements.length - 1; i >= 0; i--) {
        const element = headingElements[i];
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveId(headings[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <div className="sticky top-24">
      <div className="bg-[#FAFAFA] rounded-xl p-6 border border-[#0C0C0F]/10">
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[#0C0C0F]/10">
          <List className="w-5 h-5 text-[#2d8a4e]" />
          <h3 className="font-[Shubbak] font-bold text-[#0C0C0F]">محتويات المقال</h3>
        </div>

        <nav>
          <ul className="space-y-2">
            {headings.map((heading) => {
              const isActive = activeId === heading.id;
              return (
                <li key={heading.id} className={heading.level === 3 ? "mr-4" : ""}>
                  <a
                    href={`#${heading.id}`}
                    className={`
                      block font-[Shubbak] text-sm py-1 transition-colors
                      ${isActive ? "text-[#2d8a4e] font-bold" : "text-[#6B7280] hover:text-[#2d8a4e]"}
                    `}
                  >
                    {heading.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
