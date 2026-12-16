"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { User, Dumbbell, CalendarDays, Settings, Baby } from "lucide-react";

interface ProfileMobileBottomNavProps {
  accountType: "PLAYER" | "PARENT";
}

export function ProfileMobileBottomNav({ accountType }: ProfileMobileBottomNavProps) {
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
    { id: "profile", label: "الملف", icon: User, href: "/profile/player#profile" },
    { id: "training", label: "التدريب", icon: Dumbbell, href: "/profile/player#training" },
    { id: "subscription", label: "الاشتراك", icon: CalendarDays, href: "/profile/player#subscription" },
    { id: "settings", label: "الإعدادات", icon: Settings, href: "/profile/player#settings" },
  ];

  const parentTabs = [
    { id: "profile", label: "الملف", icon: User, href: "/profile/parent#profile" },
    { id: "children", label: "أبنائي", icon: Baby, href: "/profile/parent#children" },
    { id: "settings", label: "الإعدادات", icon: Settings, href: "/profile/parent#settings" },
  ];

  const tabs = accountType === "PLAYER" ? playerTabs : parentTabs;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#e5e7eb] z-50">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 ${
                isActive
                  ? "text-[#2d8a4e]"
                  : "text-[#6b7280] hover:text-[#2d8a4e]"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              <span className="text-[10px] font-[Shubbak] font-medium">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
