import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/sites/mda/Navbar"
import { Footer } from "@/components/sites/mda/Footer"
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar"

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
    <div className="min-h-screen bg-[#f7f7f7] flex flex-col" dir="rtl">
      <Navbar lang="ar" variant="dashboard" user={session.user} />
      
      <div className="flex-1 flex flex-col lg:flex-row pt-[72px]">
        <DashboardSidebar user={session.user} />
        
        <main className="flex-1 min-w-0 w-full">
          {children}
        </main>
      </div>
      
      <Footer lang="ar" />
    </div>
  )
}
