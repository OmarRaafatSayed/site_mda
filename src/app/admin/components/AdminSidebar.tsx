"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  GraduationCap, 
  Newspaper, 
  Users, 
  FileText, 
  Image as ImageIcon, 
  Palette, 
  CreditCard, 
  UserCog, 
  Plug,
  X,
  Home,
  LogOut
} from "lucide-react"
import { signOut } from "next-auth/react"

interface AdminSidebarProps {
  activeTab: string
  isOpen: boolean
  onClose: () => void
}

export function AdminSidebar({ activeTab, isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname()
  
  const navItems = [
    { id: "overview", label: "نظرة عامة", icon: LayoutDashboard, href: "/admin/overview" },
    { id: "programs", label: "البرامج", icon: GraduationCap, href: "/admin/programs" },
    { id: "news", label: "الأخبار", icon: Newspaper, href: "/admin/news" },
    { id: "team", label: "الفريق", icon: Users, href: "/admin/team" },
    { id: "content", label: "المحتوى", icon: FileText, href: "/admin/content" },
    { id: "design", label: "التصميم", icon: Palette, href: "/admin/design" },
    { id: "payments", label: "المدفوعات", icon: CreditCard, href: "/admin/payments" },
    { id: "users", label: "المستخدمين", icon: UserCog, href: "/admin/users" },
    { id: "gateways", label: "بوابات الدفع", icon: Plug, href: "/admin/gateways" },
  ]

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" })
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 right-0 h-screen w-[280px] bg-white dark:bg-[#1A1A1A] 
          border-l border-[#E5E7EB] dark:border-[#2A2A2A] z-50
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"}
        `}
      >
        {/* Header with Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-[#E5E7EB] dark:border-[#2A2A2A]">
          <div className="flex items-center gap-3">
            <Image
              src="/wp/wp-content/uploads/2024/02/mda-football-logo.png"
              alt="مدى"
              width={36}
              height={36}
              className="object-contain"
            />
            <h1 className="text-lg font-bold text-[#0C0C0F] dark:text-white">لوحة التحكم</h1>
          </div>
          <button
            onClick={onClose}
            className="md:hidden p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#0C0C0F] dark:text-white" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-64px-80px)]">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                  ${isActive 
                    ? "bg-[#2d8a4e] text-white shadow-lg shadow-[#2d8a4e]/20" 
                    : "text-[#0C0C0F] dark:text-[#E5E7EB] hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A]"
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Footer Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#1A1A1A] space-y-2">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#2d8a4e]/10 text-[#2d8a4e] dark:bg-[#2d8a4e]/20 dark:text-[#a5fe3d] hover:bg-[#2d8a4e]/20 dark:hover:bg-[#2d8a4e]/30 transition-colors font-medium"
          >
            <Home className="w-4 h-4" />
            <span>العودة للموقع</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors font-medium"
          >
            <LogOut className="w-4 h-4" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>
    </>
  )
}
