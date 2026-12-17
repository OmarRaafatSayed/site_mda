"use client"

import { useState, useEffect } from "react"
import { Plus, Edit2, Trash2, Eye, EyeOff, GripVertical, FilePlus, Upload, X, Image as ImageIcon, Video, ExternalLink, Search } from "lucide-react"
import { toast } from "sonner"
import { getAllPages, getPageDefinition, getSectionDefinition, type SectionField } from "@/lib/sectionRegistry"

interface PageSection {
  id: string
  page: string
  sectionKey: string
  data: Record<string, any>
  order: number
  isVisible: boolean
}

export function ContentTab() {
  const [selectedPage, setSelectedPage] = useState("home")
  const [sections, setSections] = useState<PageSection[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingSection, setEditingSection] = useState<PageSection | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>("")
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const [formData, setFormData] = useState<Record<string, any>>({})

  const allPages = getAllPages()
  const currentPageDef = getPageDefinition(selectedPage)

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
      toast.error("فشل تحميل الأقسام")
    } finally {
      setLoading(false)
    }
  }

  const openAddModal = (sectionKey: string) => {
    const sectionDef = getSectionDefinition(selectedPage, sectionKey)
    if (!sectionDef) return

    setEditingSection(null)
    setFormData({
      sectionKey,
      order: sections.length,
      isVisible: true,
    })
    setImageFile(null)
    setImagePreview("")
    setVideoFile(null)
    setShowModal(true)
  }

  const openEditModal = (section: PageSection) => {
    setEditingSection(section)
    setFormData({
      sectionKey: section.sectionKey,
      ...section.data,
      order: section.order,
      isVisible: section.isVisible,
    })
    setImageFile(null)
    setImagePreview(section.data.imageUrl || "")
    setVideoFile(null)
    setShowModal(true)
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      toast.error("الملف المحدد ليس صورة")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("حجم الصورة يجب أن يكون أقل من 5 ميجابايت")
      return
    }

    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("video/")) {
      toast.error("الملف المحدد ليس فيديو")
      return
    }

    if (file.size > 50 * 1024 * 1024) {
      toast.error("حجم الفيديو يجب أن يكون أقل من 50 ميجابايت")
      return
    }

    setVideoFile(file)
    toast.success("تم اختيار الفيديو")
  }

  const uploadFile = async (file: File, folder: string): Promise<string | null> => {
    const data = new FormData()
    data.append("file", file)
    data.append("folder", folder)

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: data,
      })

      if (res.ok) {
        const result = await res.json()
        return result.url
      } else {
        toast.error("فشل رفع الملف")
        return null
      }
    } catch (error) {
      console.error("Failed to upload file:", error)
      toast.error("خطأ في رفع الملف")
      return null
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const sectionDef = getSectionDefinition(selectedPage, formData.sectionKey)
    if (!sectionDef) return

    // Build data object from form
    const data: Record<string, any> = {}
    
    for (const field of sectionDef.fields) {
      if (field.bilingual) {
        data[`${field.name}_ar`] = formData[`${field.name}_ar`] || null
        data[`${field.name}_en`] = formData[`${field.name}_en`] || null
      } else {
        data[field.name] = formData[field.name] || null
      }
    }

    // Handle image upload
    if (imageFile) {
      const uploadedUrl = await uploadFile(imageFile, `content/${selectedPage}`)
      if (uploadedUrl) {
        data.imageUrl = uploadedUrl
      }
    } else if (formData.imageUrl) {
      data.imageUrl = formData.imageUrl
    }

    // Handle video upload
    if (videoFile) {
      const uploadedUrl = await uploadFile(videoFile, `content/${selectedPage}`)
      if (uploadedUrl) {
        data.videoUrl = uploadedUrl
        data.videoType = "uploaded"
      }
    } else if (formData.videoUrl) {
      data.videoUrl = formData.videoUrl
      data.videoType = formData.videoType || "youtube"
    }

    const payload = {
      ...(editingSection && { id: editingSection.id }),
      page: selectedPage,
      sectionKey: formData.sectionKey,
      data,
      order: formData.order || 0,
      isVisible: formData.isVisible !== false,
    }

    try {
      const res = await fetch("/api/admin/sections", {
        method: editingSection ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        toast.success(editingSection ? "تم تحديث القسم" : "تم إضافة القسم")
        fetchSections()
        setShowModal(false)
      } else {
        const error = await res.json()
        toast.error(error.message || "فشل في حفظ القسم")
      }
    } catch (error) {
      console.error("Failed to save section:", error)
      toast.error("حدث خطأ أثناء الحفظ")
    }
  }

  const toggleVisible = async (id: string, currentState: boolean) => {
    try {
      const res = await fetch("/api/admin/sections", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isVisible: !currentState }),
      })
      if (res.ok) {
        toast.success("تم تحديث الحالة")
        fetchSections()
      }
    } catch (error) {
      console.error("Failed to toggle section:", error)
      toast.error("فشل في تحديث الحالة")
    }
  }

  const deleteSection = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا القسم؟ ستظهر القيم الافتراضية في الموقع.")) return

    try {
      const res = await fetch(`/api/admin/sections?id=${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        toast.success("تم حذف القسم")
        fetchSections()
      } else {
        toast.error("فشل في حذف القسم")
      }
    } catch (error) {
      console.error("Failed to delete section:", error)
      toast.error("حدث خطأ أثناء الحذف")
    }
  }

  const filteredPages = allPages.filter((page) =>
    page.labelAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
    page.labelEn.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const currentSectionDef = editingSection
    ? getSectionDefinition(selectedPage, editingSection.sectionKey)
    : formData.sectionKey
    ? getSectionDefinition(selectedPage, formData.sectionKey)
    : null

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white">إدارة المحتوى</h2>
            <p className="text-sm text-[#0C0C0F]/60 dark:text-gray-400 mt-1">
              {currentPageDef?.labelAr} — {sections.length} {sections.length === 1 ? "قسم" : "أقسام"}
            </p>
          </div>
        </div>

        {/* Page Selector + Search */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0C0C0F]/40 dark:text-gray-600" />
            <input
              type="text"
              placeholder="بحث في الصفحات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
            />
          </div>
          
          <select
            value={selectedPage}
            onChange={(e) => setSelectedPage(e.target.value)}
            className="px-4 py-2.5 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d] font-bold"
          >
            {filteredPages.map((page) => (
              <option key={page.key} value={page.key}>
                {page.labelAr} ({page.labelEn})
              </option>
            ))}
          </select>
        </div>

        {/* Available Sections (from registry) */}
        {currentPageDef && (
          <div className="bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg p-4 border border-[#E5E7EB] dark:border-[#2A2A2A]">
            <h3 className="text-sm font-bold text-[#0C0C0F] dark:text-white mb-3">الأقسام المتاحة:</h3>
            <div className="flex flex-wrap gap-2">
              {currentPageDef.sections.map((section) => (
                <button
                  key={section.key}
                  onClick={() => openAddModal(section.key)}
                  className="px-3 py-1.5 bg-white dark:bg-[#0C0C0F] border border-[#E5E7EB] dark:border-[#2A2A2A] text-[#0C0C0F] dark:text-white rounded-lg text-sm hover:border-[#2d8a4e] dark:hover:border-[#a5fe3d] transition-colors flex items-center gap-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {section.labelAr}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sections List */}
        {loading ? (
          <div className="text-center py-12 text-[#0C0C0F]/60 dark:text-gray-400">جاري التحميل...</div>
        ) : sections.length === 0 ? (
          <div className="text-center py-16">
            <FilePlus className="w-16 h-16 text-[#0C0C0F]/20 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-[#0C0C0F]/60 dark:text-gray-400 mb-4 text-lg">لا توجد أقسام في هذه الصفحة</p>
            <p className="text-sm text-[#0C0C0F]/40 dark:text-gray-500 mb-6">
              اختر قسماً من الأقسام المتاحة أعلاه لإضافته
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sections.map((section) => {
              const sectionDef = getSectionDefinition(selectedPage, section.sectionKey)
              const thumbnail = section.data.imageUrl || section.data.image_ar || section.data.image_en

              return (
                <div
                  key={section.id}
                  className="bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg p-6 flex items-start gap-4 border border-transparent dark:border-[#2A2A2A] hover:border-[#2d8a4e]/20 dark:hover:border-[#2d8a4e]/30 transition-all group"
                >
                  <GripVertical className="w-5 h-5 text-[#0C0C0F]/30 dark:text-gray-600 mt-1 cursor-move opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {thumbnail && (
                    <div className="w-16 h-16 bg-[#0C0C0F]/5 dark:bg-white/5 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={thumbnail}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="font-bold text-[#0C0C0F] dark:text-white truncate">
                        {section.data.title_ar || section.data.titleAr || sectionDef?.labelAr || section.sectionKey}
                      </h3>
                      <span className="text-xs px-2 py-1 rounded-full bg-[#0C0C0F]/5 dark:bg-white/5 text-[#0C0C0F]/60 dark:text-gray-400 font-mono">
                        {section.sectionKey}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          section.isVisible
                            ? "bg-[#2d8a4e]/20 text-[#2d8a4e] dark:bg-[#2d8a4e]/30 dark:text-[#a5fe3d]"
                            : "bg-[#0C0C0F]/10 dark:bg-white/10 text-[#0C0C0F]/60 dark:text-gray-500"
                        }`}
                      >
                        {section.isVisible ? "ظاهر" : "مخفي"}
                      </span>
                    </div>
                    {(section.data.subtitle_ar || section.data.body_ar) && (
                      <p className="text-sm text-[#0C0C0F]/60 dark:text-gray-500 line-clamp-2">
                        {section.data.subtitle_ar || section.data.body_ar?.substring(0, 100)}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => toggleVisible(section.id, section.isVisible)}
                      className="p-2 hover:bg-white dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
                      title={section.isVisible ? "إخفاء" : "إظهار"}
                    >
                      {section.isVisible ? (
                        <Eye className="w-5 h-5 text-[#2d8a4e] dark:text-[#a5fe3d]" />
                      ) : (
                        <EyeOff className="w-5 h-5 text-[#0C0C0F]/40 dark:text-gray-600" />
                      )}
                    </button>
                    <button
                      onClick={() => openEditModal(section)}
                      className="p-2 hover:bg-white dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
                      title="تعديل"
                    >
                      <Edit2 className="w-5 h-5 text-[#0C0C0F]/60 dark:text-gray-400" />
                    </button>
                    <button
                      onClick={() => deleteSection(section.id)}
                      className="p-2 hover:bg-white dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
                      title="حذف"
                    >
                      <Trash2 className="w-5 h-5 text-red-500 dark:text-red-400" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Section Editor Modal */}
      {showModal && currentSectionDef && (
        <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#1A1A1A] rounded-xl max-w-3xl w-full my-8 border border-[#E5E7EB] dark:border-[#2A2A2A]">
            <div className="sticky top-0 bg-white dark:bg-[#1A1A1A] border-b border-[#E5E7EB] dark:border-[#2A2A2A] p-6 flex items-center justify-between rounded-t-xl z-10">
              <div>
                <h3 className="text-xl font-bold text-[#0C0C0F] dark:text-white">
                  {editingSection ? "تعديل القسم" : "إضافة قسم"}
                </h3>
                <p className="text-sm text-[#0C0C0F]/60 dark:text-gray-400 mt-1">
                  {currentSectionDef.labelAr} ({currentSectionDef.key})
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#0C0C0F] dark:text-white" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
              {/* Dynamic Fields */}
              {currentSectionDef.fields.map((field) => {
                if (field.bilingual) {
                  return (
                    <div key={field.name} className="space-y-4">
                      <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white">
                        {field.label} {field.required && "*"}
                      </label>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-[#0C0C0F]/60 dark:text-gray-400 mb-2">عربي</label>
                          {field.type === "textarea" || field.type === "richtext" ? (
                            <textarea
                              required={field.required}
                              value={formData[`${field.name}_ar`] || ""}
                              onChange={(e) => setFormData({ ...formData, [`${field.name}_ar`]: e.target.value })}
                              rows={4}
                              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                            />
                          ) : (
                            <input
                              type="text"
                              required={field.required}
                              value={formData[`${field.name}_ar`] || ""}
                              onChange={(e) => setFormData({ ...formData, [`${field.name}_ar`]: e.target.value })}
                              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                            />
                          )}
                        </div>

                        <div>
                          <label className="block text-xs text-[#0C0C0F]/60 dark:text-gray-400 mb-2">English</label>
                          {field.type === "textarea" || field.type === "richtext" ? (
                            <textarea
                              value={formData[`${field.name}_en`] || ""}
                              onChange={(e) => setFormData({ ...formData, [`${field.name}_en`]: e.target.value })}
                              rows={4}
                              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                            />
                          ) : (
                            <input
                              type="text"
                              value={formData[`${field.name}_en`] || ""}
                              onChange={(e) => setFormData({ ...formData, [`${field.name}_en`]: e.target.value })}
                              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  )
                }

                if (field.type === "image") {
                  return (
                    <div key={field.name}>
                      <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                        {field.label}
                      </label>
                      <div className="flex items-start gap-4">
                        {imagePreview && (
                          <div className="relative w-32 h-32 bg-[#F5F5F5] dark:bg-[#0C0C0F] rounded-lg overflow-hidden border border-[#E5E7EB] dark:border-[#2A2A2A]">
                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                          </div>
                        )}
                        <label className="flex-1 cursor-pointer">
                          <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg p-6 text-center hover:border-[#2d8a4e] dark:hover:border-[#a5fe3d] transition-colors bg-white dark:bg-[#0C0C0F]">
                            <Upload className="w-8 h-8 text-[#0C0C0F]/40 dark:text-gray-600 mx-auto mb-2" />
                            <p className="text-sm text-[#0C0C0F]/60 dark:text-gray-400">
                              {imageFile ? imageFile.name : "رفع من الجهاز"}
                            </p>
                            <p className="text-xs text-[#0C0C0F]/40 dark:text-gray-600 mt-1">
                              الحد الأقصى: 5 ميجابايت
                            </p>
                          </div>
                          <input type="file" accept="image/*" onChange={handleImageSelect} className="hidden" />
                        </label>
                      </div>
                    </div>
                  )
                }

                if (field.type === "video") {
                  return (
                    <div key={field.name} className="space-y-3">
                      <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white">{field.label}</label>
                      
                      <div className="flex gap-2">
                        <label className="flex-1 cursor-pointer">
                          <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg p-4 text-center hover:border-[#2d8a4e] dark:hover:border-[#a5fe3d] transition-colors bg-white dark:bg-[#0C0C0F]">
                            <Video className="w-6 h-6 text-[#0C0C0F]/40 dark:text-gray-600 mx-auto mb-1" />
                            <p className="text-xs text-[#0C0C0F]/60 dark:text-gray-400">
                              {videoFile ? videoFile.name : "رفع من الجهاز"}
                            </p>
                          </div>
                          <input type="file" accept="video/*" onChange={handleVideoSelect} className="hidden" />
                        </label>
                      </div>

                      <div className="relative">
                        <input
                          type="url"
                          placeholder="أو أدخل رابط YouTube/Vimeo"
                          value={formData.videoUrl || ""}
                          onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value, videoType: "youtube" })}
                          className="w-full px-4 py-2 pr-10 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                        />
                        <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0C0C0F]/40 dark:text-gray-600" />
                      </div>
                    </div>
                  )
                }

                if (field.type === "url") {
                  return (
                    <div key={field.name}>
                      <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                        {field.label}
                      </label>
                      <input
                        type="url"
                        required={field.required}
                        value={formData[field.name] || ""}
                        onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                        className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                      />
                    </div>
                  )
                }

                return null
              })}

              {/* Order & Visibility */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#E5E7EB] dark:border-[#2A2A2A]">
                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">الترتيب</label>
                  <input
                    type="number"
                    value={formData.order || 0}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isVisible !== false}
                      onChange={(e) => setFormData({ ...formData, isVisible: e.target.checked })}
                      className="w-5 h-5 rounded border-[#E5E7EB] dark:border-[#2A2A2A] text-[#2d8a4e] focus:ring-[#2d8a4e] dark:bg-[#0C0C0F]"
                    />
                    <span className="text-sm font-medium text-[#0C0C0F] dark:text-white">ظاهر في الموقع</span>
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB] dark:border-[#2A2A2A]">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] text-[#0C0C0F] dark:text-white rounded-lg font-bold hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#2d8a4e] text-white rounded-lg font-bold hover:bg-[#246d3d] transition-colors"
                >
                  {editingSection ? "حفظ التعديلات" : "إضافة القسم"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}