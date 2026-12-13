"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  User, 
  Dumbbell, 
  CalendarDays, 
  Settings, 
  Baby,
  LogOut,
  ArrowRight
} from "lucide-react";
import { signOut } from "next-auth/react";

interface DashboardSidebarProps {
  user: {
    name?: string | null;
    email?: string | null;
    accountType: "PLAYER" | "PARENT";
  };
}

export function DashboardSidebar({ user }: DashboardSidebarProps) {
  const [currentTab, setCurrentTab] = useState("profile");
  
  const isPlayer = user.accountType === "PLAYER";
  
  // Track hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || "profile";
      setCurrentTab(hash);
    };
    
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);
  
  const playerTabs = [
    { id: "profile", label: "الملف الشخصي", icon: User, href: "/dashboard/player#profile" },
    { id: "training", label: "البرنامج التدريبي", icon: Dumbbell, href: "/dashboard/player#training" },
    { id: "subscription", label: "الاشتراك", icon: CalendarDays, href: "/dashboard/player#subscription" },
    { id: "settings", label: "الإعدادات", icon: Settings, href: "/dashboard/player#settings" },
  ];
  
  const parentTabs = [
    { id: "profile", label: "الملف الشخصي", icon: User, href: "/dashboard/parent#profile" },
    { id: "children", label: "أبنائي", icon: Baby, href: "/dashboard/parent#children" },
    { id: "settings", label: "الإعدادات", icon: Settings, href: "/dashboard/parent#settings" },
  ];
  
  const tabs = isPlayer ? playerTabs : parentTabs;
  
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <>
      {/* Mobile Tab Bar - visible only on mobile, below navbar */}
      <div className="lg:hidden sticky top-[72px] z-30 bg-white border-b border-[#e5e7eb] overflow-x-auto scrollbar-hide w-full">
        <nav className="flex gap-2 px-4 py-3 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            
            return (
              <a
                key={tab.id}
                href={tab.href}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-[Shubbak] font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? "bg-[#2d8a4e] text-white"
                    : "bg-gray-100 text-[#0c0c0f] hover:bg-gray-200"
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>{tab.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Sidebar - Desktop only */}
      <aside className="hidden lg:flex lg:flex-col w-[280px] bg-white border-l border-[#e5e7eb] min-h-[calc(100vh-72px)] sticky top-[72px] flex-shrink-0 self-start">
        {/* User Card */}
        <div className="p-6 border-b border-[#e5e7eb]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#2d8a4e] flex items-center justify-center text-white font-bold text-xl font-[Shubbak] flex-shrink-0">
              {user.name ? getInitials(user.name) : "M"}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-[Shubbak] font-bold text-[#0c0c0f] truncate">{user.name || "مستخدم"}</h3>
              <span className="inline-block mt-1 px-3 py-1 rounded-full text-xs font-medium font-[Shubbak] bg-[#a5fe3d]/20 text-[#2d8a4e]">
                {isPlayer ? "لاعب" : "ولي أمر"}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            
            return (
              <a
                key={tab.id}
                href={tab.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-[Shubbak] ${
                  isActive
                    ? "bg-[#2d8a4e] text-white border-inline-start-4 border-[#a5fe3d]"
                    : "text-[#0c0c0f] hover:bg-[#f0fdf4] hover:text-[#2d8a4e]"
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="font-medium">{tab.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-[#e5e7eb] space-y-2">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#0c0c0f] hover:bg-gray-50 transition-all duration-200 font-[Shubbak] focus:outline-none focus:ring-2 focus:ring-[#2d8a4e]"
          >
            <ArrowRight className="w-5 h-5 flex-shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="font-medium">العودة للموقع</span>
          </Link>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200 font-[Shubbak] focus:outline-none focus:ring-2 focus:ring-red-600"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </aside>
    </>
  );
}