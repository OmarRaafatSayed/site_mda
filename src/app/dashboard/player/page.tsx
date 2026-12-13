"use client"

import { useState, useEffect } from "react"
import { ChevronLeft } from "lucide-react"
import ProfileTab from "./components/ProfileTab"
import TrainingTab from "./components/TrainingTab"
import SubscriptionTab from "./components/SubscriptionTab"
import SettingsTab from "./components/SettingsTab"

type TabType = "profile" | "training" | "subscription" | "settings"

export default function PlayerDashboardPage() {
  const [activeTab, setActiveTab] = useState<TabType>("profile")

  // Sync with hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) as TabType;
      if (hash && ["profile", "training", "subscription", "settings"].includes(hash)) {
        setActiveTab(hash);
      }
    };
    
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const getTabTitle = () => {
    switch (activeTab) {
      case "profile": return "الملف الشخصي"
      case "training": return "البرنامج التدريبي"
      case "subscription": return "الاشتراك"
      case "settings": return "الإعدادات"
    }
  }

  const getTabDescription = () => {
    switch (activeTab) {
      case "profile": return "عرض وتحديث بياناتك الشخصية"
      case "training": return "متابعة برنامجك التدريبي والفيديوهات"
      case "subscription": return "معلومات الاشتراك والحصص المتبقية"
      case "settings": return "إعدادات الحساب والأمان"
    }
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 w-full">
      <div className="max-w-6xl mx-auto w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-4 md:mb-6 font-[Shubbak] flex-wrap" aria-label="التنقل">
          <a href="/" className="text-[#6b7280] hover:text-[#2d8a4e] transition-colors">
            الرئيسية
          </a>
          <ChevronLeft className="w-4 h-4 text-[#6b7280] rotate-180" aria-hidden="true" />
          <a href="/dashboard/player" className="text-[#6b7280] hover:text-[#2d8a4e] transition-colors">
            لوحة التحكم
          </a>
          <ChevronLeft className="w-4 h-4 text-[#6b7280] rotate-180" aria-hidden="true" />
          <span className="text-[#0c0c0f] font-medium">{getTabTitle()}</span>
        </nav>

        {/* Page Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#0c0c0f] mb-2 font-[Shubbak]">
            {getTabTitle()}
          </h1>
          <p className="text-[#6b7280] font-[Shubbak] text-sm md:text-base">
            {getTabDescription()}
          </p>
        </div>

        {/* Tab Content */}
        <div className="w-full">
          {activeTab === "profile" && <ProfileTab />}
          {activeTab === "training" && <TrainingTab />}
          {activeTab === "subscription" && <SubscriptionTab />}
          {activeTab === "settings" && <SettingsTab />}
        </div>
      </div>
    </div>
  )
}
