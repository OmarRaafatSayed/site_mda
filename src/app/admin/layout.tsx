"use client"

import { useState } from "react"
import { AdminSidebar } from "./components/AdminSidebar"
import { AdminHeader } from "./components/AdminHeader"
import { MobileBottomNav } from "./components/MobileBottomNav"
import { ThemeProvider } from "./components/ThemeProvider"
import { usePathname } from "next/navigation"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  
  // Extract active tab from pathname
  const activeTab = pathname.split("/")[2] || "overview"

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0C0C0F] transition-colors duration-200">
        <AdminSidebar 
          activeTab={activeTab as any}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <div className="md:mr-[280px]">
          <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
          
          <main className="p-6">
            <div className="bg-white dark:bg-[#1A1A1A] rounded-xl border border-[#E5E7EB] dark:border-[#2A2A2A] p-6 transition-colors duration-200">
              {children}
            </div>
          </main>
        </div>

        <MobileBottomNav activeTab={activeTab as any} />
      </div>
    </ThemeProvider>
  )
}
