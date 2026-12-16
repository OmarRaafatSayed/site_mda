import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { AdminDesktopNav } from "@/components/dashboard/AdminDesktopNav"
import { AdminMobileBottomNav } from "@/components/dashboard/AdminMobileBottomNav"
import { Toaster } from "sonner"

export const metadata = {
  title: "لوحة التحكم - MDA Academy",
  description: "إدارة موقع أكاديمية مهاب الدسوقي",
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session || session.user.accountType !== "ADMIN") {
    redirect("/login?callbackUrl=/admin")
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F5F5F5] font-[family-name:var(--font-shubbak)]">
      <Toaster position="top-center" richColors />
      <AdminDesktopNav />
      <main className="md:mr-64 pb-20 md:pb-0">
        {children}
      </main>
      <AdminMobileBottomNav />
    </div>
  )
}
