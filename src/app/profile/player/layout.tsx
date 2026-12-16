import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { ProfileMobileBottomNav } from "@/components/profile/ProfileMobileBottomNav"
import { ProfileDesktopNav } from "@/components/profile/ProfileDesktopNav"

export default async function PlayerProfileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  if (session.user.accountType !== "PLAYER") {
    redirect("/profile/parent")
  }

  return (
    <div className="min-h-screen bg-[#f7f7f7]" dir="rtl">
      <ProfileDesktopNav user={session.user} />
      
      <main className="w-full pb-24 lg:pb-0">
        {children}
      </main>

      <ProfileMobileBottomNav accountType="PLAYER" />
    </div>
  )
}
