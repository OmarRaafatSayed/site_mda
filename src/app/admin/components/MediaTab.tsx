"use client"

import { Upload } from "lucide-react"

export function MediaTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#0C0C0F]">مكتبة الوسائط</h2>
        <button className="bg-[#2d8a4e] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2">
          <Upload className="w-5 h-5" />
          رفع ملف
        </button>
      </div>
      <div className="text-center py-12 text-[#0C0C0F]/60">
        قريباً - إدارة الصور والفيديوهات
      </div>
    </div>
  )
}
