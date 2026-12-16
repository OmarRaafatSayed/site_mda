"use client"

import { useEffect, useState } from "react"
import { Users, Calendar, Newspaper, TrendingUp, ArrowUpRight, Activity } from "lucide-react"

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
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30"
    },
    { 
      icon: Calendar, 
      label: "البرامج", 
      value: stats.programs, 
      color: "from-[#2d8a4e] to-[#246d3d]",
      bgColor: "bg-[#2d8a4e]/10",
      borderColor: "border-[#2d8a4e]/30"
    },
    { 
      icon: Newspaper, 
      label: "الأخبار", 
      value: stats.articles, 
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30"
    },
    { 
      icon: TrendingUp, 
      label: "الزوار", 
      value: stats.visits, 
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30"
    },
  ]

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Activity className="w-8 h-8 text-[#a5fe3d] animate-pulse" />
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {statsCards.map((stat, index) => (
              <div
                key={index}
                className={`group relative bg-gradient-to-br ${stat.color} rounded-2xl p-6 border ${stat.borderColor} hover:scale-105 transition-all duration-300 overflow-hidden`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.bgColor} p-3 rounded-xl border ${stat.borderColor}`}>
                      <stat.icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-4xl font-black text-white mb-1">
                      {stat.value.toLocaleString('ar-EG')}
                    </p>
                    <p className="text-sm font-bold text-white/80">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-[#2d8a4e]/20">
            <h3 className="text-lg font-black text-white mb-4 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-[#2d8a4e] to-[#a5fe3d] rounded-full"></div>
              إجراءات سريعة
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { label: "إضافة برنامج", color: "from-[#2d8a4e] to-[#246d3d]" },
                { label: "نشر خبر", color: "from-blue-500 to-blue-600" },
                { label: "إضافة عضو", color: "from-purple-500 to-purple-600" },
              ].map((action, i) => (
                <button
                  key={i}
                  className={`group bg-gradient-to-br ${action.color} text-white py-4 px-6 rounded-xl font-bold hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-between`}
                >
                  <span>{action.label}</span>
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-[#2d8a4e]/20">
            <h3 className="text-lg font-black text-white mb-4 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-[#2d8a4e] to-[#a5fe3d] rounded-full"></div>
              النشاط الأخير
            </h3>
            <div className="space-y-3">
              {[
                { action: "تسجيل مستخدم جديد", time: "منذ 5 دقائق" },
                { action: "تحديث برنامج", time: "منذ ساعة" },
                { action: "نشر خبر", time: "منذ 3 ساعات" },
                { action: "إضافة عضو فريق", time: "منذ يوم" },
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 px-4 bg-[#0C0C0F] rounded-lg border border-[#2d8a4e]/10 hover:border-[#2d8a4e]/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#a5fe3d] rounded-full animate-pulse"></div>
                    <p className="font-medium text-white">{activity.action}</p>
                  </div>
                  <p className="text-sm text-[#c9c5b2]">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
