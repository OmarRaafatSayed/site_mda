"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, 
  FileText, 
  Palette, 
  Trophy, 
  Newspaper, 
  Users, 
  CreditCard, 
  Image, 
  UserCog, 
  LogOut,
  Menu,
  X
} from "lucide-react";
import { signOut } from "next-auth/react";
import { useState } from "react";

interface AdminSidebarProps {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    accountType: "PLAYER" | "PARENT" | "ADMIN";
  };
}

export function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    { href: "/admin/overview", label: "نظرة عامة", icon: LayoutDashboard },
    { href: "/admin/content", label: "المحتوى", icon: FileText },
    { href: "/admin/design", label: "التصميم", icon: Palette },
    { href: "/admin/programs", label: "البرامج", icon: Trophy },
    { href: "/admin/news", label: "الأخبار والمجلة", icon: Newspaper },
    { href: "/admin/team", label: "الفريق", icon: Users },
    { href: "/admin/payments", label: "المدفوعات", icon: CreditCard },
    { href: "/admin/media", label: "الوسائط", icon: Image },
    { href: "/admin/users", label: "المستخدمين", icon: UserCog },
  ];

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 right-4 z-[60] p-2 bg-white rounded-lg shadow-lg border border-[#e5e7eb]"
        aria-label="فتح القائمة"
      >
        {isMobileOpen ? (
          <X className="w-6 h-6 text-[#0c0c0f]" />
        ) : (
          <Menu className="w-6 h-6 text-[#0c0c0f]" />
        )}
      </button>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 h-screen bg-white border-l border-[#e5e7eb] z-50 w-72
          transition-all duration-300 ease-in-out
          ${isMobileOpen ? 'right-0' : '-right-72'}
          lg:right-0
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-[#e5e7eb]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2d8a4e] to-[#a5fe3d] flex items-center justify-center text-white font-bold text-sm font-[Shubbak]">
                {user.name ? getInitials(user.name) : "AD"}
              </div>
              <div>
                <h3 className="font-[Shubbak] font-bold text-[#0c0c0f] text-sm">
                  {user.name || "مدير"}
                </h3>
                <span className="text-xs font-[Shubbak] text-[#6b7280]">
                  مدير النظام
                </span>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-[Shubbak] font-medium ${
                    isActive
                      ? "bg-[#2d8a4e] text-white shadow-sm"
                      : "text-[#6b7280] hover:bg-[#F5F5F5] hover:text-[#2d8a4e]"
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={2} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer Actions */}
          <div className="p-4 border-t border-[#e5e7eb] space-y-2">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-[#6b7280] hover:bg-[#F5F5F5] hover:text-[#2d8a4e] transition-all font-[Shubbak] font-medium"
            >
              <span>عرض الموقع</span>
            </Link>

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-red-600 hover:bg-red-50 transition-all font-[Shubbak] font-medium"
            >
              <LogOut className="w-5 h-5" strokeWidth={2} />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
