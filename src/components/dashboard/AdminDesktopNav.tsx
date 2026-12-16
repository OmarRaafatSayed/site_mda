import Link from "next/link"
import { LayoutDashboard, FileText, Palette, Calendar, Newspaper, Users, CreditCard, Image, UserCog, LogOut } from "lucide-react"

export function AdminDesktopNav() {
  return (
    <aside className="hidden md:block fixed right-0 top-0 h-screen w-64 bg-[#0C0C0F] text-white p-6 overflow-y-auto">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-[#a5fe3d]">MDA Admin</h2>
        <p className="text-sm text-white/60 mt-1">لوحة التحكم</p>
      </div>

      <nav className="space-y-2">
        {[
          { icon: LayoutDashboard, label: "نظرة عامة", href: "/admin" },
          { icon: FileText, label: "المحتوى", href: "/admin?tab=content" },
          { icon: Palette, label: "التصميم", href: "/admin?tab=design" },
          { icon: Calendar, label: "البرامج", href: "/admin?tab=programs" },
          { icon: Newspaper, label: "الأخبار", href: "/admin?tab=news" },
          { icon: Users, label: "الفريق", href: "/admin?tab=team" },
          { icon: CreditCard, label: "الدفع", href: "/admin?tab=payments" },
          { icon: Image, label: "الوسائط", href: "/admin?tab=media" },
          { icon: UserCog, label: "المستخدمين", href: "/admin?tab=users" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-10">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors text-[#a5fe3d]"
        >
          <LogOut className="w-5 h-5" />
          <span>الموقع الرئيسي</span>
        </Link>
      </div>
    </aside>
  )
}
