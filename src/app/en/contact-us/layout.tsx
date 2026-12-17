import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — MDA",
  description: "Get in touch with MDA Football Club",
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
