"use client"

import { useEffect, useState } from "react"
import { Users, Calendar, FileText, TrendingUp } from "lucide-react"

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
    { icon: Users, label: "إجمالي المستخدمين", value: stats.users, color: "#2d8a4e" },
    { icon: Calendar, label: "البرامج النشطة", value: stats.programs, color: "#a5fe3d" },
    { icon: FileText, label: "المقالات", value: stats.articles, color: "#c9c5b2" },
    { icon: TrendingUp, label: "الزوار هذا الشهر", value: stats.visits, color: "#2d8a4e" },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-[#0C0C0F] mb-6">نظرة عامة</h2>
      </div>

      {loading ? (
        <div className="text-center py-12 text-[#0C0C0F]/60">جاري التحميل...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statsCards.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#F5F5F5] rounded-xl p-6 flex items-start gap-4"
              >
                <div
                  className="p-3 rounded-lg"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
                <div>
                  <p className="text-sm text-[#0C0C0F]/60 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-[#0C0C0F]">
                    {stat.value.toLocaleString('ar-EG')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#F5F5F5] rounded-xl p-6">
            <h3 className="text-lg font-bold text-[#0C0C0F] mb-4">الإجراءات السريعة</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="bg-[#2d8a4e] text-white py-3 px-4 rounded-lg font-bold hover:bg-[#246d3d] transition-colors">
                إضافة برنامج جديد
              </button>
              <button className="bg-[#2d8a4e] text-white py-3 px-4 rounded-lg font-bold hover:bg-[#246d3d] transition-colors">
                إضافة خبر
              </button>
              <button className="bg-[#2d8a4e] text-white py-3 px-4 rounded-lg font-bold hover:bg-[#246d3d] transition-colors">
                إضافة عضو فريق
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
