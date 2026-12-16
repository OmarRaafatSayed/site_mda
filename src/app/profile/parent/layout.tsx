import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { ProfileMobileBottomNav } from "@/components/profile/ProfileMobileBottomNav"
import { ProfileDesktopNav } from "@/components/profile/ProfileDesktopNav"

export default async function ParentProfileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  if (session.user.accountType !== "PARENT") {
    redirect("/profile/player")
  }

  return (
    <div className="min-h-screen bg-[#f7f7f7]" dir="rtl">
      <ProfileDesktopNav user={session.user} />
      
      <main className="w-full pb-24 lg:pb-0">
        {children}
      </main>

      <ProfileMobileBottomNav accountType="PARENT" />
    </div>
  )
}
