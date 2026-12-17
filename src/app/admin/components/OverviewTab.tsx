"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  Users, 
  GraduationCap, 
  Newspaper, 
  TrendingUp, 
  Plus,
  ArrowUpRight,
  Activity,
  Clock
} from "lucide-react"

interface Stats {
  users: number
  programs: number
  articles: number
  visits: number
}

export function OverviewTab() {
  const [stats, setStats] = useState<Stats>({
    users: 0,
    programs: 0,
    articles: 0,
    visits: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats")
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error)
    } finally {
      setLoading(false)
    }
  }

  const statsCards = [
    { 
      icon: Users, 
      label: "المستخدمين", 
      value: stats.users, 
      color: "bg-gradient-to-br from-blue-500 to-blue-600",
      iconBg: "bg-blue-100 dark:bg-blue-500/20",
      iconColor: "text-blue-600 dark:text-blue-400"
    },
    { 
      icon: GraduationCap, 
      label: "البرامج النشطة", 
      value: stats.programs, 
      color: "bg-gradient-to-br from-[#2d8a4e] to-[#246d3d]",
      iconBg: "bg-[#2d8a4e]/10 dark:bg-[#2d8a4e]/20",
      iconColor: "text-[#2d8a4e] dark:text-[#a5fe3d]"
    },
    { 
      icon: Newspaper, 
      label: "المقالات المنشورة", 
      value: stats.articles, 
      color: "bg-gradient-to-br from-purple-500 to-purple-600",
      iconBg: "bg-purple-100 dark:bg-purple-500/20",
      iconColor: "text-purple-600 dark:text-purple-400"
    },
    { 
      icon: TrendingUp, 
      label: "الزيارات (تقريبي)", 
      value: stats.visits, 
      color: "bg-gradient-to-br from-orange-500 to-orange-600",
      iconBg: "bg-orange-100 dark:bg-orange-500/20",
      iconColor: "text-orange-600 dark:text-orange-400"
    },
  ]

  const quickActions = [
    { label: "إضافة برنامج", icon: GraduationCap, href: "/admin/programs", color: "from-[#2d8a4e] to-[#246d3d]" },
    { label: "نشر خبر", icon: Newspaper, href: "/admin/news", color: "from-blue-500 to-blue-600" },
    { label: "إضافة عضو فريق", icon: Users, href: "/admin/team", color: "from-purple-500 to-purple-600" },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Activity className="w-8 h-8 text-[#2d8a4e] dark:text-[#a5fe3d] animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white mb-2">مرحبًا بك في لوحة التحكم</h2>
        <p className="text-[#0C0C0F] dark:text-white/60 dark:text-white/60">إليك نظرة عامة على إحصائيات النظام</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="bg-white dark:bg-[#0C0C0F] rounded-xl p-6 border border-[#E5E7EB] dark:border-[#2A2A2A] hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.iconBg} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${stat.iconColor}`} strokeWidth={2} />
                </div>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#0C0C0F] dark:text-white mb-1">
                  {stat.value.toLocaleString('ar-EG')}
                </p>
                <p className="text-sm font-medium text-[#0C0C0F] dark:text-white/60 dark:text-white/60">{stat.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-[#0C0C0F] rounded-xl p-6 border border-[#E5E7EB] dark:border-[#2A2A2A]">
        <h3 className="text-lg font-bold text-[#0C0C0F] dark:text-white mb-4 flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-[#2d8a4e] to-[#a5fe3d] rounded-full"></div>
          إجراءات سريعة
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {quickActions.map((action, i) => {
            const Icon = action.icon
            return (
              <Link
                key={i}
                href={action.href}
                className={`group bg-gradient-to-br ${action.color} text-white py-4 px-6 rounded-xl font-bold hover:scale-105 hover:shadow-xl transition-all duration-200 flex items-center justify-between`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" strokeWidth={2.5} />
                  <span>{action.label}</span>
                </div>
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
              </Link>
            )
          })}
        </div>
      </div>

      {/* System Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Quick Links */}
        <div className="bg-white dark:bg-[#0C0C0F] rounded-xl p-6 border border-[#E5E7EB] dark:border-[#2A2A2A]">
          <h3 className="text-lg font-bold text-[#0C0C0F] dark:text-white mb-4">روابط سريعة</h3>
          <div className="space-y-2">
            {[
              { label: "إدارة البرامج", href: "/admin/programs" },
              { label: "إدارة المحتوى", href: "/admin/content" },
              { label: "إعدادات التصميم", href: "/admin/design" },
              { label: "إدارة المستخدمين", href: "/admin/users" },
            ].map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A] transition-colors group"
              >
                <span className="text-[#0C0C0F] dark:text-white font-medium">{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#0C0C0F] dark:text-white/40 dark:text-white/40 group-hover:text-[#2d8a4e] dark:group-hover:text-[#a5fe3d] group-hover:translate-x-[-4px] group-hover:translate-y-[4px] transition-all" />
              </Link>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white dark:bg-[#0C0C0F] rounded-xl p-6 border border-[#E5E7EB] dark:border-[#2A2A2A]">
          <h3 className="text-lg font-bold text-[#0C0C0F] dark:text-white mb-4">حالة النظام</h3>
          <div className="space-y-3">
            {[
              { label: "قاعدة البيانات", status: "متصلة", color: "text-green-600 dark:text-green-400" },
              { label: "واجهة API", status: "نشطة", color: "text-green-600 dark:text-green-400" },
              { label: "تخزين الملفات", status: "متاح", color: "text-green-600 dark:text-green-400" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg">
                <span className="text-[#0C0C0F] dark:text-white font-medium">{item.label}</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className={`text-sm font-medium ${item.color}`}>{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
