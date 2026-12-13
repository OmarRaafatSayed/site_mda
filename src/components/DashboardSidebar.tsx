"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { useState } from "react"

interface DashboardSidebarProps {
  user: {
    name?: string | null
    email?: string | null
    accountType: "PLAYER" | "PARENT"
  }
  accountType: "PLAYER" | "PARENT"
}

export default function DashboardSidebar({ user, accountType }: DashboardSidebarProps) {
  const pathname = usePathname()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    await signOut({ callbackUrl: "/" })
  }

  const playerLinks = [
    { href: "/dashboard/player", label: "البروفايل", icon: "👤" },
    { href: "/dashboard/player#training", label: "البرنامج التدريبي", icon: "⚽" },
    { href: "/dashboard/player#subscription", label: "الاشتراك", icon: "📅" },
    { href: "/dashboard/player#settings", label: "الإعدادات", icon: "⚙️" },
  ]

  const parentLinks = [
    { href: "/dashboard/parent", label: "البروفايل", icon: "👤" },
    { href: "/dashboard/parent#children", label: "أبنائي اللاعبين", icon: "👨‍👦" },
    { href: "/dashboard/parent#settings", label: "الإعدادات", icon: "⚙️" },
  ]

  const links = accountType === "PLAYER" ? playerLinks : parentLinks

  return (
    <aside className="w-64 bg-white border-l border-gray-200 min-h-screen flex flex-col">
      {/* User Info */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="w-20 h-20 bg-gradient-to-br from-[#2d8a4e] to-[#246d3d] rounded-full flex items-center justify-center text-white text-3xl mb-3">
            {accountType === "PLAYER" ? "⚽" : "👨‍👦"}
          </div>
          
          {/* Name */}
          <h2 className="text-lg font-bold text-gray-900 mb-1">
            {user.name || "مستخدم"}
          </h2>
          
          {/* Account Type Badge */}
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#2d8a4e]/10 text-[#2d8a4e]">
            {accountType === "PLAYER" ? "لاعب" : "ولي أمر"}
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {links.map((link) => {
            const isActive = pathname === link.href || 
                            (link.href.includes("#") && pathname === link.href.split("#")[0])
            
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all
                    ${
                      isActive
                        ? "bg-[#2d8a4e] text-white shadow-sm"
                        : "text-gray-700 hover:bg-gray-100"
                    }
                  `}
                >
                  <span className="text-lg">{link.icon}</span>
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="text-lg">🚪</span>
          {isLoggingOut ? "جاري تسجيل الخروج..." : "تسجيل الخروج"}
        </button>
      </div>
    </aside>
  )
}
