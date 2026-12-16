"use client"

import { useState, useEffect } from "react"
import { Plus, Edit2, Trash2, Eye, EyeOff } from "lucide-react"

interface Section {
  id: string
  page: string
  sectionKey: string
  title: string | null
  content: string | null
  order: number
  isActive: boolean
}

export function ContentTab() {
  const [sections, setSections] = useState<Section[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPage, setSelectedPage] = useState("home")

  useEffect(() => {
    fetchSections()
  }, [selectedPage])

  const fetchSections = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/sections?page=${selectedPage}`)
      if (res.ok) {
        const data = await res.json()
        setSections(data)
      }
    } catch (error) {
      console.error("Failed to fetch sections:", error)
    } finally {
      setLoading(false)
    }
  }

  const toggleActive = async (id: string, currentState: boolean) => {
    try {
      const res = await fetch(`/api/admin/sections`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive: !currentState }),
      })
      if (res.ok) {
        fetchSections()
      }
    } catch (error) {
      console.error("Failed to toggle section:", error)
    }
  }

  const deleteSection = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا القسم؟")) return
    
    try {
      const res = await fetch(`/api/admin/sections?id=${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        fetchSections()
      }
    } catch (error) {
      console.error("Failed to delete section:", error)
    }
  }

  const pages = [
    { value: "home", label: "الرئيسية" },
    { value: "programs", label: "البرامج" },
    { value: "team", label: "الفريق" },
    { value: "faq", label: "الأسئلة" },
    { value: "contact", label: "اتصل بنا" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-2xl font-bold text-[#0C0C0F]">إدارة المحتوى</h2>
        <button
          onClick={() => alert("قريباً - إضافة قسم جديد")}
          className="bg-[#2d8a4e] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          إضافة قسم جديد
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {pages.map((page) => (
          <button
            key={page.value}
            onClick={() => setSelectedPage(page.value)}
            className={`px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap transition-colors ${
              selectedPage === page.value
                ? "bg-[#2d8a4e] text-white"
                : "bg-[#F5F5F5] text-[#0C0C0F] hover:bg-[#c9c5b2]"
            }`}
          >
            {page.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12 text-[#0C0C0F]/60">جاري التحميل...</div>
      ) : sections.length === 0 ? (
        <div className="text-center py-12 text-[#0C0C0F]/60">لا توجد أقسام</div>
      ) : (
        <div className="space-y-4">
          {sections.map((section) => (
            <div
              key={section.id}
              className="bg-[#F5F5F5] rounded-lg p-6 flex items-start justify-between"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-bold text-[#0C0C0F]">
                    {section.title || section.sectionKey}
                  </h3>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      section.isActive
                        ? "bg-[#2d8a4e]/20 text-[#2d8a4e]"
                        : "bg-[#0C0C0F]/10 text-[#0C0C0F]/60"
                    }`}
                  >
                    {section.isActive ? "نشط" : "معطل"}
                  </span>
                </div>
                <p className="text-sm text-[#0C0C0F]/60 line-clamp-2">
                  {section.content}
                </p>
              </div>

              <div className="flex items-center gap-2 mr-4">
                <button
                  onClick={() => toggleActive(section.id, section.isActive)}
                  className="p-2 hover:bg-white rounded-lg transition-colors"
                >
                  {section.isActive ? (
                    <Eye className="w-5 h-5 text-[#2d8a4e]" />
                  ) : (
                    <EyeOff className="w-5 h-5 text-[#0C0C0F]/40" />
                  )}
                </button>
                <button className="p-2 hover:bg-white rounded-lg transition-colors">
                  <Edit2 className="w-5 h-5 text-[#0C0C0F]/60" />
                </button>
                <button
                  onClick={() => deleteSection(section.id)}
                  className="p-2 hover:bg-white rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5 text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
