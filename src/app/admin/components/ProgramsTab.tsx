"use client"

import { useState, useEffect } from "react"
import { Plus, Edit2, Trash2, Eye, EyeOff, DollarSign, X } from "lucide-react"

interface Program {
  id: string
  slug: string
  titleAr: string
  titleEn: string | null
  descAr: string
  descEn: string | null
  price: number | null
  imageUrl: string | null
  features: string | null
  isActive: boolean
  order: number
  _count?: { subscriptions: number }
}

interface ProgramFormData {
  slug: string
  titleAr: string
  titleEn: string
  descAr: string
  descEn: string
  price: string
  imageUrl: string
  features: string
  order: string
}

export function ProgramsTab() {
  const [programs, setPrograms] = useState<Program[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingProgram, setEditingProgram] = useState<Program | null>(null)
  const [formData, setFormData] = useState<ProgramFormData>({
    slug: "",
    titleAr: "",
    titleEn: "",
    descAr: "",
    descEn: "",
    price: "",
    imageUrl: "",
    features: "",
    order: "0",
  })

  useEffect(() => {
    fetchPrograms()
  }, [])

  const fetchPrograms = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/programs")
      if (res.ok) {
        const data = await res.json()
        setPrograms(data)
      }
    } catch (error) {
      console.error("Failed to fetch programs:", error)
    } finally {
      setLoading(false)
    }
  }

  const openAddModal = () => {
    setEditingProgram(null)
    setFormData({
      slug: "",
      titleAr: "",
      titleEn: "",
      descAr: "",
      descEn: "",
      price: "",
      imageUrl: "",
      features: "",
      order: "0",
    })
    setShowModal(true)
  }

  const openEditModal = (program: Program) => {
    setEditingProgram(program)
    setFormData({
      slug: program.slug,
      titleAr: program.titleAr,
      titleEn: program.titleEn || "",
      descAr: program.descAr,
      descEn: program.descEn || "",
      price: program.price?.toString() || "",
      imageUrl: program.imageUrl || "",
      features: program.features || "",
      order: program.order.toString(),
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingProgram(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const payload = {
      ...(editingProgram && { id: editingProgram.id }),
      slug: formData.slug,
      titleAr: formData.titleAr,
      titleEn: formData.titleEn || null,
      descAr: formData.descAr,
      descEn: formData.descEn || null,
      price: formData.price ? parseFloat(formData.price) : null,
      imageUrl: formData.imageUrl || null,
      features: formData.features || null,
      order: parseInt(formData.order) || 0,
    }

    try {
      const res = await fetch("/api/admin/programs", {
        method: editingProgram ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        fetchPrograms()
        closeModal()
      } else {
        const error = await res.json()
        alert(error.error || "فشل في حفظ البرنامج")
      }
    } catch (error) {
      console.error("Failed to save program:", error)
      alert("حدث خطأ أثناء الحفظ")
    }
  }

  const toggleActive = async (id: string, currentState: boolean) => {
    try {
      const res = await fetch("/api/admin/programs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive: !currentState }),
      })
      if (res.ok) {
        fetchPrograms()
      }
    } catch (error) {
      console.error("Failed to toggle program:", error)
    }
  }

  const deleteProgram = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا البرنامج؟")) return

    try {
      const res = await fetch(`/api/admin/programs?id=${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        fetchPrograms()
      }
    } catch (error) {
      console.error("Failed to delete program:", error)
    }
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#0C0C0F]">إدارة البرامج</h2>
          <button
            onClick={openAddModal}
            className="bg-[#2d8a4e] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            إضافة برنامج
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-[#0C0C0F]/60">جاري التحميل...</div>
        ) : programs.length === 0 ? (
          <div className="text-center py-12 text-[#0C0C0F]/60">لا توجد برامج</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program) => (
              <div
                key={program.id}
                className="bg-[#F5F5F5] rounded-xl p-6 flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-bold text-[#0C0C0F] text-lg">
                    {program.titleAr}
                  </h3>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      program.isActive
                        ? "bg-[#2d8a4e]/20 text-[#2d8a4e]"
                        : "bg-[#0C0C0F]/10 text-[#0C0C0F]/60"
                    }`}
                  >
                    {program.isActive ? "نشط" : "معطل"}
                  </span>
                </div>

                {program.price && (
                  <div className="flex items-center gap-2 mb-4">
                    <DollarSign className="w-5 h-5 text-[#2d8a4e]" />
                    <span className="text-2xl font-bold text-[#2d8a4e]">
                      {program.price} جنيه
                    </span>
                  </div>
                )}

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-[#0C0C0F]/10">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleActive(program.id, program.isActive)}
                      className="p-2 hover:bg-white rounded-lg transition-colors"
                    >
                      {program.isActive ? (
                        <Eye className="w-5 h-5 text-[#2d8a4e]" />
                      ) : (
                        <EyeOff className="w-5 h-5 text-[#0C0C0F]/40" />
                      )}
                    </button>
                    <button
                      onClick={() => openEditModal(program)}
                      className="p-2 hover:bg-white rounded-lg transition-colors"
                    >
                      <Edit2 className="w-5 h-5 text-[#0C0C0F]/60" />
                    </button>
                    <button
                      onClick={() => deleteProgram(program.id)}
                      className="p-2 hover:bg-white rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </button>
                  </div>
                  {program._count && (
                    <span className="text-sm text-[#0C0C0F]/60">
                      {program._count.subscriptions} مشترك
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-[#0C0C0F]/10 p-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#0C0C0F]">
                {editingProgram ? "تعديل البرنامج" : "إضافة برنامج جديد"}
              </h3>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-[#F5F5F5] rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                  المعرّف (Slug) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  placeholder="football-training"
                  disabled={!!editingProgram}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    العنوان بالعربية *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.titleAr}
                    onChange={(e) => setFormData({ ...formData, titleAr: e.target.value })}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    العنوان بالإنجليزية
                  </label>
                  <input
                    type="text"
                    value={formData.titleEn}
                    onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                  الوصف بالعربية *
                </label>
                <textarea
                  required
                  value={formData.descAr}
                  onChange={(e) => setFormData({ ...formData, descAr: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                  الوصف بالإنجليزية
                </label>
                <textarea
                  value={formData.descEn}
                  onChange={(e) => setFormData({ ...formData, descEn: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    السعر (جنيه)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    الترتيب
                  </label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                  رابط الصورة
                </label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                  المميزات (JSON array)
                </label>
                <textarea
                  value={formData.features}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e] font-mono text-sm"
                  placeholder='["ميزة 1", "ميزة 2", "ميزة 3"]'
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2 border border-[#0C0C0F]/20 rounded-lg font-bold hover:bg-[#F5F5F5] transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#2d8a4e] text-white rounded-lg font-bold hover:bg-[#246d3d] transition-colors"
                >
                  {editingProgram ? "حفظ التعديلات" : "إضافة"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
