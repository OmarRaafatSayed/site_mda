import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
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
    <div className="min-h-screen bg-[#0a0a0a]">
      <Toaster position="top-center" theme="dark" richColors />
      {children}
    </div>
  )
}
