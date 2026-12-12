// English segment layout — overrides html lang/dir for /en/* routes.
// Next.js allows a nested layout to re-declare <html> only when it is
// a root segment layout (no parent layout owns the <html> tag).
// Since our root layout already owns <html>, we just pass children through
// and handle lang/dir via the root layout's params below.
export default function EnglishLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
