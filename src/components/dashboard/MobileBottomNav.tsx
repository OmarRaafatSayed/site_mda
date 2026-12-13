"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { User, Dumbbell, CalendarDays, Settings, Baby } from "lucide-react";

interface MobileBottomNavProps {
  accountType: "PLAYER" | "PARENT";
}

export function MobileBottomNav({ accountType }: MobileBottomNavProps) {
  const [currentTab, setCurrentTab] = useState("profile");
  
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
    { id: "profile", label: "الملف", icon: User, href: "/dashboard/player#profile" },
    { id: "training", label: "التدريب", icon: Dumbbell, href: "/dashboard/player#training" },
    { id: "subscription", label: "الاشتراك", icon: CalendarDays, href: "/dashboard/player#subscription" },
    { id: "settings", label: "الإعدادات", icon: Settings, href: "/dashboard/player#settings" },
  ];
  
  const parentTabs = [
    { id: "profile", label: "الملف", icon: User, href: "/dashboard/parent#profile" },
    { id: "children", label: "أبنائي", icon: Baby, href: "/dashboard/parent#children" },
    { id: "settings", label: "الإعدادات", icon: Settings, href: "/dashboard/parent#settings" },
  ];
  
  const tabs = accountType === "PLAYER" ? playerTabs : parentTabs;
  
  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#e5e7eb] shadow-[0_-2px_10px_rgba(0,0,0,0.05)] lg:hidden"
      style={{
        paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))",
      }}
    >
      <div className="flex items-center justify-around px-2 pt-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl min-w-[70px] transition-all duration-200 ${
                isActive
                  ? "text-[#2d8a4e]"
                  : "text-[#6b7280] active:bg-gray-100"
              }`}
            >
              <Icon 
                className={`w-6 h-6 transition-all duration-200 ${
                  isActive ? "stroke-[2.5]" : "stroke-[2]"
                }`}
                aria-hidden="true"
              />
              <span className={`text-xs font-[Shubbak] transition-all duration-200 ${
                isActive ? "font-bold" : "font-medium"
              }`}>
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#2d8a4e] rounded-b-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
