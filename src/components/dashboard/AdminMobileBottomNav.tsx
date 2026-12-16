import Link from "next/link"
import { LayoutDashboard, FileText, Calendar, Users, Settings } from "lucide-react"

export function AdminMobileBottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0C0C0F] border-t border-white/10 px-4 py-3 flex justify-around items-center z-50">
      {[
        { icon: LayoutDashboard, label: "الرئيسية", href: "/admin" },
        { icon: FileText, label: "المحتوى", href: "/admin?tab=content" },
        { icon: Calendar, label: "البرامج", href: "/admin?tab=programs" },
        { icon: Users, label: "المستخدمين", href: "/admin?tab=users" },
        { icon: Settings, label: "الإعدادات", href: "/admin?tab=design" },
      ].map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="flex flex-col items-center gap-1 text-white/70 hover:text-[#a5fe3d] transition-colors"
        >
          <item.icon className="w-6 h-6" />
          <span className="text-xs">{item.label}</span>
        </Link>
      ))}
    </nav>
  )
}
