"use client"

import { Plus } from "lucide-react"

export function NewsTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#0C0C0F]">إدارة الأخبار</h2>
        <button className="bg-[#2d8a4e] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" />
          إضافة خبر
        </button>
      </div>
      <div className="text-center py-12 text-[#0C0C0F]/60">
        قريباً - إدارة الأخبار والمقالات
      </div>
    </div>
  )
}
