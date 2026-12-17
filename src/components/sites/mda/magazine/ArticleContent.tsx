"use client";

import { TableOfContents } from "./TableOfContents";

interface Article {
  contentAr: string;
  contentEn: string | null;
  titleEn: string | null;
}

export function ArticleContent({ article }: { article: Article }) {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_280px] gap-12">
          {/* Main Content */}
          <article className="max-w-[680px] mx-auto lg:mx-0">
            <div className="prose prose-lg max-w-none">
              <div
                className="font-[Shubbak] text-[#0C0C0F] text-lg leading-[1.8]"
                style={{
                  wordSpacing: "0.05em",
                }}
              >
                {article.contentAr.split("\n\n").map((paragraph, idx) => {
                  // Check if it's a heading
                  if (paragraph.startsWith("##")) {
                    const headingText = paragraph.replace(/^##\s*/, "");
                    return (
                      <h2
                        key={idx}
                        id={`heading-${idx}`}
                        className="text-3xl font-black text-[#0C0C0F] mt-12 mb-4 scroll-mt-24"
                      >
                        {headingText}
                      </h2>
                    );
                  }
                  
                  if (paragraph.startsWith("###")) {
                    const headingText = paragraph.replace(/^###\s*/, "");
                    return (
                      <h3
                        key={idx}
                        id={`heading-${idx}`}
                        className="text-2xl font-bold text-[#0C0C0F] mt-8 mb-3 scroll-mt-24"
                      >
                        {headingText}
                      </h3>
                    );
                  }

                  // Check if it's a blockquote
                  if (paragraph.startsWith(">")) {
                    const quoteText = paragraph.replace(/^>\s*/, "");
                    return (
                      <blockquote
                        key={idx}
                        className="border-r-4 border-[#2d8a4e] bg-[#FAFAFA] p-6 my-8 rounded-lg italic text-[#6B7280]"
                      >
                        {quoteText}
                      </blockquote>
                    );
                  }

                  // Regular paragraph
                  return (
                    <p key={idx} className="mb-6 text-[#0C0C0F]">
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* English Version */}
            {article.titleEn && article.contentEn && (
              <div className="mt-16 pt-16 border-t-2 border-[#0C0C0F]/10">
                <h2 className="text-4xl font-black text-[#0C0C0F] mb-6 font-[Shubbak]">
                  {article.titleEn}
                </h2>
                <div className="prose prose-lg max-w-none">
                  <div className="font-[Shubbak] text-[#0C0C0F] text-lg leading-[1.8]">
                    {article.contentEn.split("\n\n").map((paragraph, idx) => (
                      <p key={idx} className="mb-6">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </article>

          {/* Sidebar - Table of Contents (Desktop only) */}
          <aside className="hidden lg:block">
            <TableOfContents content={article.contentAr} />
          </aside>
        </div>
      </div>
    </div>
  );
}
