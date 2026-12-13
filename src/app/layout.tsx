import type { Metadata } from "next";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";

export const metadata: Metadata = {
  title: "MDA FOOTBALL CLUB – WON'T STOP",
  description: "نادي مدى لكرة القدم — احترافيتنا وقوتك بمعايير ملهاش آخر",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col w-full">
        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:right-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#2d8a4e] focus:text-white focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2d8a4e]"
        >
          الانتقال إلى المحتوى الرئيسي
        </a>
        <AuthProvider>
          <main id="main-content" className="w-full">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
