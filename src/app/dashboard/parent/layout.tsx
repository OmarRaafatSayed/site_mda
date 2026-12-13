import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { MobileBottomNav } from "@/components/dashboard/MobileBottomNav"
import { DesktopNav } from "@/components/dashboard/DesktopNav"

export default async function ParentDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  if (session.user.accountType !== "PARENT") {
    redirect("/dashboard/player")
  }

  return (
    <div className="min-h-screen bg-[#f7f7f7]" dir="rtl">
      <DesktopNav user={session.user} />
      
      <main className="w-full pb-24 lg:pb-0">
        {children}
      </main>

      <MobileBottomNav accountType="PARENT" />
    </div>
  )
}
