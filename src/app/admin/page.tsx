"use client"

import { useState } from "react"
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

  return (
    <div className="p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[#0C0C0F] mb-2">لوحة التحكم</h1>
        <p className="text-[#0C0C0F]/60">إدارة شاملة لموقع أكاديمية مهاب الدسوقي</p>
      </div>

      {/* Desktop Tabs */}
      <div className="hidden md:flex gap-2 mb-8 overflow-x-auto">
        {[
          { id: "overview", label: "نظرة عامة" },
          { id: "content", label: "المحتوى" },
          { id: "design", label: "التصميم" },
          { id: "programs", label: "البرامج" },
          { id: "news", label: "الأخبار" },
          { id: "team", label: "الفريق" },
          { id: "payments", label: "الدفع" },
          { id: "media", label: "الوسائط" },
          { id: "users", label: "المستخدمين" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className={`px-6 py-3 rounded-lg font-bold text-sm transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-[#2d8a4e] text-white"
                : "bg-white text-[#0C0C0F] hover:bg-[#c9c5b2]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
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
  )
}
