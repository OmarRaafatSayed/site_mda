"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, GraduationCap, Newspaper, Users, CreditCard } from "lucide-react"

interface MobileBottomNavProps {
  activeTab: string
}

export function MobileBottomNav({ activeTab }: MobileBottomNavProps) {
  const pathname = usePathname()

  const navItems = [
    { id: "overview", label: "الرئيسية", icon: LayoutDashboard, href: "/admin/overview" },
    { id: "programs", label: "البرامج", icon: GraduationCap, href: "/admin/programs" },
    { id: "news", label: "الأخبار", icon: Newspaper, href: "/admin/news" },
    { id: "team", label: "الفريق", icon: Users, href: "/admin/team" },
    { id: "payments", label: "المدفوعات", icon: CreditCard, href: "/admin/payments" },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-[#1A1A1A] border-t border-[#E5E7EB] dark:border-[#2A2A2A] z-40">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`
                flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors
                ${isActive 
                  ? "text-[#2d8a4e]" 
                  : "text-[#0C0C0F]/60 dark:text-[#E5E7EB]/60"
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
