"use client"

import { Search, Filter } from "lucide-react"

export function UsersTab() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-bold text-[#0C0C0F]">إدارة المستخدمين</h2>
        <div className="flex gap-2">
          <div className="flex-1 md:w-64 relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0C0C0F]/40" />
            <input
              type="text"
              placeholder="بحث..."
              className="w-full pr-10 pl-4 py-2 rounded-lg border-2 border-[#0C0C0F]/10"
            />
          </div>
          <button className="p-2 border-2 border-[#0C0C0F]/10 rounded-lg hover:bg-[#F5F5F5] transition-colors">
            <Filter className="w-5 h-5 text-[#0C0C0F]/60" />
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        {["الكل", "لاعبين", "أولياء أمور", "مديرين"].map((filter) => (
          <button
            key={filter}
            className="px-4 py-2 rounded-lg bg-[#F5F5F5] text-[#0C0C0F] hover:bg-[#c9c5b2] transition-colors text-sm font-bold"
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="text-center py-12 text-[#0C0C0F]/60">
        لا يوجد مستخدمون حالياً
      </div>
    </div>
  )
}
