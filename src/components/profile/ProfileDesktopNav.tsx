"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { User, Dumbbell, CalendarDays, Settings, Baby, LogOut, ArrowRight } from "lucide-react";
import { signOut } from "next-auth/react";

interface ProfileDesktopNavProps {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    accountType: "PLAYER" | "PARENT" | "ADMIN";
  };
}

export function ProfileDesktopNav({ user }: ProfileDesktopNavProps) {
  const [currentTab, setCurrentTab] = useState("profile");
  
  const isPlayer = user.accountType === "PLAYER";
  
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
    { id: "profile", label: "الملف الشخصي", icon: User, href: "/profile/player#profile" },
    { id: "training", label: "البرنامج التدريبي", icon: Dumbbell, href: "/profile/player#training" },
    { id: "subscription", label: "الاشتراك", icon: CalendarDays, href: "/profile/player#subscription" },
    { id: "settings", label: "الإعدادات", icon: Settings, href: "/profile/player#settings" },
  ];
  
  const parentTabs = [
    { id: "profile", label: "الملف الشخصي", icon: User, href: "/profile/parent#profile" },
    { id: "children", label: "أبنائي", icon: Baby, href: "/profile/parent#children" },
    { id: "settings", label: "الإعدادات", icon: Settings, href: "/profile/parent#settings" },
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
    <div className="hidden lg:block w-full bg-white border-b border-[#e5e7eb] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* User Info */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#2d8a4e] flex items-center justify-center text-white font-bold text-sm font-[Shubbak]">
              {user.name ? getInitials(user.name) : "M"}
            </div>
            <div>
              <h3 className="font-[Shubbak] font-bold text-[#0c0c0f]">{user.name || "مستخدم"}</h3>
              <span className="text-xs font-[Shubbak] text-[#6b7280]">
                {isPlayer ? "لاعب" : "ولي أمر"}
              </span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentTab === tab.id;
              
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 font-[Shubbak] font-medium ${
                    isActive
                      ? "bg-[#2d8a4e] text-white"
                      : "text-[#6b7280] hover:bg-[#F5F5F5] hover:text-[#2d8a4e]"
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-[#6b7280] hover:bg-[#F5F5F5] hover:text-[#2d8a4e] transition-all duration-200 font-[Shubbak] font-medium"
            >
              <ArrowRight className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              <span>الموقع</span>
            </Link>
            
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200 font-[Shubbak] font-medium"
            >
              <LogOut className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
