"use client"

import { useState } from "react"
import { LayoutDashboard, FileText, Newspaper, Users, Calendar, Settings, Palette, Image, CreditCard } from "lucide-react"
import { OverviewTab } from "./components/OverviewTab"
import { ContentTab } from "./components/ContentTab"
import { DesignTab } from "./components/DesignTab"
import { ProgramsTab } from "./components/ProgramsTab"
import { NewsTab } from "./components/NewsTab"
import { TeamTab } from "./components/TeamTab"
import { PaymentsTab } from "./components/PaymentsTab"
import { MediaTab } from "./components/MediaTab"
import { UsersTab } from "./components/UsersTab"

type TabType = "overview" | "content" | "design" | "programs" | "news" | "team" | "payments" | "media" | "users"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>("overview")

  const tabs = [
    { id: "overview", label: "الرئيسية", icon: LayoutDashboard },
    { id: "programs", label: "البرامج", icon: Calendar },
    { id: "news", label: "الأخبار", icon: Newspaper },
    { id: "team", label: "الفريق", icon: Users },
    { id: "content", label: "المحتوى", icon: FileText },
    { id: "media", label: "الوسائط", icon: Image },
    { id: "design", label: "التصميم", icon: Palette },
    { id: "payments", label: "المدفوعات", icon: CreditCard },
    { id: "users", label: "المستخدمين", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#0f0f0f] to-[#1a1a1a]">
      {/* Top Header */}
      <div className="bg-[#0C0C0F] border-b border-[#2d8a4e]/20 px-6 py-4">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white">لوحة التحكم</h1>
            <p className="text-sm text-[#c9c5b2]">أكاديمية مهاب الدسوقي</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-[#2d8a4e]/10 border border-[#2d8a4e]/30 rounded-lg px-4 py-2">
              <div className="w-2 h-2 bg-[#a5fe3d] rounded-full animate-pulse"></div>
              <span className="text-sm text-[#a5fe3d] font-bold">متصل</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Grid */}
      <div className="max-w-[1600px] mx-auto px-6 py-6">
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`group relative flex flex-col items-center justify-center gap-2 p-4 rounded-xl transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-gradient-to-br from-[#2d8a4e] to-[#246d3d] shadow-lg shadow-[#2d8a4e]/30 scale-105"
                  : "bg-[#1a1a1a] hover:bg-[#242424] border border-[#2d8a4e]/10"
              }`}
            >
              <tab.icon 
                className={`w-6 h-6 transition-all ${
                  activeTab === tab.id 
                    ? "text-white" 
                    : "text-[#c9c5b2] group-hover:text-[#a5fe3d]"
                }`}
                strokeWidth={2.5}
              />
              <span className={`text-xs font-bold ${
                activeTab === tab.id 
                  ? "text-white" 
                  : "text-[#c9c5b2] group-hover:text-white"
              }`}>
                {tab.label}
              </span>
              {activeTab === tab.id && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#a5fe3d] rounded-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-[#0C0C0F] rounded-2xl border border-[#2d8a4e]/20 p-6 md:p-8 shadow-2xl">
          {activeTab === "overview" && <OverviewTab />}
          {activeTab === "content" && <ContentTab />}
          {activeTab === "design" && <DesignTab />}
          {activeTab === "programs" && <ProgramsTab />}
          {activeTab === "news" && <NewsTab />}
          {activeTab === "team" && <TeamTab />}
          {activeTab === "payments" && <PaymentsTab />}
          {activeTab === "media" && <MediaTab />}
          {activeTab === "users" && <UsersTab />}
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0C0C0F] border-t border-[#2d8a4e]/30 px-2 py-3 flex justify-around items-center z-50">
        {tabs.slice(0, 5).map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as TabType)}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
              activeTab === item.id
                ? "text-[#a5fe3d] bg-[#2d8a4e]/20"
                : "text-[#c9c5b2]"
            }`}
          >
            <item.icon className="w-5 h-5" strokeWidth={2.5} />
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
