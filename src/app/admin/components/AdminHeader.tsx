"use client"

import Link from "next/link"
import { Menu, Sun, Moon, Home } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function AdminHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-[#1A1A1A] border-b border-[#E5E7EB] dark:border-[#2A2A2A] px-6 py-4 transition-colors duration-200">
      <div className="flex items-center justify-between">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
        >
          <Menu className="w-6 h-6 text-[#0C0C0F] dark:text-white" />
        </button>

        <div className="flex-1" />

        <div className="flex items-center gap-2">
          {/* Return to Site - Desktop Only */}
          <Link
            href="/"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2d8a4e]/10 text-[#2d8a4e] dark:bg-[#2d8a4e]/20 dark:text-[#a5fe3d] hover:bg-[#2d8a4e]/20 dark:hover:bg-[#2d8a4e]/30 transition-colors font-medium text-sm"
          >
            <Home className="w-4 h-4" />
            <span>الموقع الرئيسي</span>
          </Link>

          {/* Theme Toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-200"
              title={theme === "dark" ? "الوضع النهاري" : "الوضع الليلي"}
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-[#a5fe3d]" />
              ) : (
                <Moon className="w-5 h-5 text-[#0C0C0F]" />
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
