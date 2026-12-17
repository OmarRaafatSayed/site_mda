"use client"

import { useState, useEffect } from "react"
import { Plus, Edit2, Trash2, Eye, EyeOff, DollarSign, X, Image as ImageIcon, Search, Filter, ArrowUpDown } from "lucide-react"
import { toast } from "sonner"

interface Program {
  id: string
  slug: string
  titleAr: string
  titleEn: string | null
  descriptionAr: string
  descriptionEn: string | null
  price: number
  durationWeeks: number | null
  sessionsPerWeek: number | null
  totalSessions: number | null
  imageUrl: string | null
  icon: string | null
  category: string
  features: string[]
  isActive: boolean
  order: number
}

export function ProgramsTab() {
  const [programs, setPrograms] = useState<Program[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingProgram, setEditingProgram] = useState<Program | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [sortBy, setSortBy] = useState<"order" | "price" | "createdAt">("order")

  // Form state
  const [formData, setFormData] = useState({
    slug: "",
    titleAr: "",
    titleEn: "",
    descriptionAr: "",
    descriptionEn: "",
    price: "",
    durationWeeks: "",
    sessionsPerWeek: "",
    totalSessions: "",
    icon: "",
    category: "core",
    features: [] as string[],
  })
  const [featureInput, setFeatureInput] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>("")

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
      } else {
        toast.error("فشل تحميل البرامج")
      }
    } catch (error) {
      console.error("Failed to fetch programs:", error)
      toast.error("حدث خطأ أثناء التحميل")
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
      descriptionAr: "",
      descriptionEn: "",
      price: "",
      durationWeeks: "",
      sessionsPerWeek: "",
      totalSessions: "",
      icon: "",
      category: "core",
      features: [],
    })
    setFeatureInput("")
    setImageFile(null)
    setImagePreview("")
    setShowModal(true)
  }

  const openEditModal = (program: Program) => {
    setEditingProgram(program)
    setFormData({
      slug: program.slug,
      titleAr: program.titleAr,
      titleEn: program.titleEn || "",
      descriptionAr: program.descriptionAr,
      descriptionEn: program.descriptionEn || "",
      price: program.price.toString(),
      durationWeeks: program.durationWeeks?.toString() || "",
      sessionsPerWeek: program.sessionsPerWeek?.toString() || "",
      totalSessions: program.totalSessions?.toString() || "",
      icon: program.icon || "",
      category: program.category,
      features: program.features,
    })
    setFeatureInput("")
    setImageFile(null)
    setImagePreview(program.imageUrl || "")
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingProgram(null)
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      toast.error("الملف المحدد ليس صورة")
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("حجم الصورة يجب أن يكون أقل من 2 ميجابايت")
      return
    }

    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const uploadImage = async (): Promise<string | null> => {
    if (!imageFile) return null

    const formData = new FormData()
    formData.append("file", imageFile)
    formData.append("folder", "programs")

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      })

      if (res.ok) {
        const data = await res.json()
        return data.url
      } else {
        toast.error("فشل رفع الصورة")
        return null
      }
    } catch (error) {
      console.error("Failed to upload image:", error)
      toast.error("خطأ في رفع الصورة")
      return null
    }
  }

  const addFeature = () => {
    if (featureInput.trim()) {
      setFormData({
        ...formData,
        features: [...formData.features, featureInput.trim()],
      })
      setFeatureInput("")
    }
  }

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index),
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    let imageUrl = editingProgram?.imageUrl || null

    if (imageFile) {
      const uploadedUrl = await uploadImage()
      if (uploadedUrl) {
        imageUrl = uploadedUrl
      }
    }

    const payload = {
      ...(editingProgram && { id: editingProgram.id }),
      slug: formData.slug,
      titleAr: formData.titleAr,
      titleEn: formData.titleEn || null,
      descriptionAr: formData.descriptionAr,
      descriptionEn: formData.descriptionEn || null,
      price: parseFloat(formData.price),
      durationWeeks: formData.durationWeeks ? parseInt(formData.durationWeeks) : null,
      sessionsPerWeek: formData.sessionsPerWeek ? parseInt(formData.sessionsPerWeek) : null,
      totalSessions: formData.totalSessions ? parseInt(formData.totalSessions) : null,
      imageUrl,
      icon: formData.icon || null,
      category: formData.category,
      features: formData.features,
    }

    try {
      const res = await fetch("/api/admin/programs", {
        method: editingProgram ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        toast.success(editingProgram ? "تم تحديث البرنامج" : "تم إضافة البرنامج")
        fetchPrograms()
        closeModal()
      } else {
        const error = await res.json()
        toast.error(error.message || "فشل في حفظ البرنامج")
      }
    } catch (error) {
      console.error("Failed to save program:", error)
      toast.error("حدث خطأ أثناء الحفظ")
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
        toast.success("تم تحديث الحالة")
        fetchPrograms()
      }
    } catch (error) {
      console.error("Failed to toggle program:", error)
      toast.error("فشل في تحديث الحالة")
    }
  }

  const deleteProgram = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا البرنامج؟")) return

    try {
      const res = await fetch(`/api/admin/programs?id=${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        toast.success("تم حذف البرنامج")
        fetchPrograms()
      } else {
        toast.error("فشل في حذف البرنامج")
      }
    } catch (error) {
      console.error("Failed to delete program:", error)
      toast.error("حدث خطأ أثناء الحذف")
    }
  }

  const filteredPrograms = programs
    .filter((p) => {
      const matchesSearch =
        p.titleAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.descriptionAr.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = categoryFilter === "all" || p.category === categoryFilter
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sortBy === "order") return a.order - b.order
      if (sortBy === "price") return a.price - b.price
      return 0
    })

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white">إدارة البرامج</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {programs.length} {programs.length === 1 ? "برنامج" : "برامج"}
            </p>
          </div>
          <button
            onClick={openAddModal}
            className="bg-[#2d8a4e] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2 justify-center"
          >
            <Plus className="w-5 h-5" />
            إضافة برنامج
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0C0C0F]/40 dark:text-white/40" />
            <input
              type="text"
              placeholder="بحث في البرامج..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-10 pl-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            >
              <option value="all">جميع الفئات</option>
              <option value="core">أساسي</option>
              <option value="pro">احترافي</option>
              <option value="elite">نخبة</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            >
              <option value="order">الترتيب</option>
              <option value="price">السعر</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-[#0C0C0F] dark:text-white/60">جاري التحميل...</div>
        ) : filteredPrograms.length === 0 ? (
          <div className="text-center py-12">
            <DollarSign className="w-16 h-16 text-[#0C0C0F] dark:text-white/20 mx-auto mb-4" />
            <p className="text-[#0C0C0F] dark:text-white/60 mb-4">لا توجد برامج</p>
            <button
              onClick={openAddModal}
              className="text-[#2d8a4e] hover:underline font-bold"
            >
              إضافة برنامج جديد
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPrograms.map((program) => (
              <div
                key={program.id}
                className="bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg p-6 flex flex-col gap-4"
              >
                {program.imageUrl && (
                  <img
                    src={program.imageUrl}
                    alt={program.titleAr}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                )}

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-[#0C0C0F] dark:text-white text-lg flex-1">{program.titleAr}</h3>
                    <span
                      className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                        program.isActive
                          ? "bg-[#2d8a4e]/20 text-[#2d8a4e] dark:bg-[#2d8a4e]/30 dark:text-[#2d8a4e]"
                          : "bg-[#0C0C0F]/10 text-[#0C0C0F] dark:bg-white/10 dark:text-white/60"
                      }`}
                    >
                      {program.isActive ? "نشط" : "معطل"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        program.category === "core"
                          ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                          : program.category === "pro"
                          ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                      }`}
                    >
                      {program.category === "core"
                        ? "أساسي"
                        : program.category === "pro"
                        ? "احترافي"
                        : "نخبة"}
                    </span>
                  </div>

                  <p className="text-sm text-[#0C0C0F]/60 dark:text-white/60 mb-3 line-clamp-2">
                    {program.descriptionAr}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#2d8a4e] dark:text-[#2d8a4e] font-bold">
                      <DollarSign className="w-4 h-4" />
                      <span>{program.price} EGP</span>
                    </div>
                    {program.totalSessions && (
                      <span className="text-xs text-[#0C0C0F]/60 dark:text-white/60">
                        {program.totalSessions} جلسة
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-[#E5E7EB] dark:border-[#2A2A2A]">
                  <button
                    onClick={() => toggleActive(program.id, program.isActive)}
                    className="flex-1 p-2 hover:bg-white dark:hover:bg-[#2A2A2A] rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    {program.isActive ? (
                      <>
                        <Eye className="w-4 h-4 text-[#2d8a4e]" />
                        <span className="text-sm text-[#0C0C0F] dark:text-white">ظاهر</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4 text-[#0C0C0F]/40 dark:text-white/40" />
                        <span className="text-sm text-[#0C0C0F] dark:text-white">مخفي</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => openEditModal(program)}
                    className="p-2 hover:bg-white dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
                  >
                    <Edit2 className="w-5 h-5 text-[#0C0C0F] dark:text-white/60" />
                  </button>
                  <button
                    onClick={() => deleteProgram(program.id)}
                    className="p-2 hover:bg-white dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-red-500 dark:text-red-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#0C0C0F] rounded-xl max-w-3xl w-full my-8">
            <div className="sticky top-0 bg-white dark:bg-[#0C0C0F] border-b border-[#E5E7EB] dark:border-[#2A2A2A] p-6 flex items-center justify-between rounded-t-xl">
              <h3 className="text-xl font-bold text-[#0C0C0F] dark:text-white">
                {editingProgram ? "تعديل البرنامج" : "إضافة برنامج جديد"}
              </h3>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#0C0C0F] dark:text-white" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">صورة البرنامج</label>
                <div className="flex items-center gap-4">
                  {imagePreview && (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                  )}
                  <label className="flex-1 cursor-pointer">
                    <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg p-6 text-center hover:border-[#2d8a4e] transition-colors">
                      <ImageIcon className="w-8 h-8 text-[#0C0C0F] dark:text-white/40 mx-auto mb-2" />
                      <p className="text-sm text-[#0C0C0F] dark:text-white/60">
                        {imageFile ? imageFile.name : "اختر صورة من الجهاز"}
                      </p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                    العنوان بالعربي *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.titleAr}
                    onChange={(e) => setFormData({ ...formData, titleAr: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                    العنوان بالإنجليزي
                  </label>
                  <input
                    type="text"
                    value={formData.titleEn}
                    onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">Slug *</label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  placeholder="football-training"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  الوصف بالعربي *
                </label>
                <textarea
                  required
                  value={formData.descriptionAr}
                  onChange={(e) => setFormData({ ...formData, descriptionAr: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  الوصف بالإنجليزي
                </label>
                <textarea
                  value={formData.descriptionEn}
                  onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              {/* Pricing & Duration */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">السعر *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">عدد الأسابيع</label>
                  <input
                    type="number"
                    value={formData.durationWeeks}
                    onChange={(e) => setFormData({ ...formData, durationWeeks: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">جلسات/أسبوع</label>
                  <input
                    type="number"
                    value={formData.sessionsPerWeek}
                    onChange={(e) => setFormData({ ...formData, sessionsPerWeek: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">إجمالي الجلسات</label>
                  <input
                    type="number"
                    value={formData.totalSessions}
                    onChange={(e) => setFormData({ ...formData, totalSessions: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>
              </div>

              {/* Category & Icon */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">الفئة *</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  >
                    <option value="core">أساسي</option>
                    <option value="pro">احترافي</option>
                    <option value="elite">نخبة</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                    أيقونة (lucide-react)
                  </label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    placeholder="Dumbbell"
                  />
                </div>
              </div>

              {/* Features */}
              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">المميزات</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        addFeature()
                      }
                    }}
                    className="flex-1 px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    placeholder="اكتب ميزة واضغط Enter"
                  />
                  <button
                    type="button"
                    onClick={addFeature}
                    className="px-4 py-2 bg-[#2d8a4e] text-white rounded-lg hover:bg-[#246d3d] transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.features.map((feature, index) => (
                    <div
                      key={index}
                      className="bg-[#F5F5F5] dark:bg-[#2A2A2A] px-3 py-1 rounded-full flex items-center gap-2"
                    >
                      <span className="text-sm text-[#0C0C0F] dark:text-white">{feature}</span>
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        className="text-[#0C0C0F] dark:text-white/60 hover:text-red-500"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB] dark:border-[#2A2A2A]">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2 bg-transparent text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg font-bold hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#2d8a4e] text-white rounded-lg font-bold hover:bg-[#246d3d] transition-colors"
                >
                  {editingProgram ? "حفظ التعديلات" : "إضافة البرنامج"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
