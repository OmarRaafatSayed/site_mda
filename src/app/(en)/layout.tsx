import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "MDA FOOTBALL CLUB – WON'T STOP",
  description: "MDA Football Club — Endless possibilities, boundless standards",
};

export default function EnglishRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
