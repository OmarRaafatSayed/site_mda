"use client"

import { useState, useEffect, useRef } from "react"
import { Plus, Edit2, Trash2, Eye, X, Users, Upload, EyeOff } from "lucide-react"
import { toast } from "sonner"

interface TeamMember {
  id: string
  nameAr: string
  titleAr: string
  bio: string | null
  imageUrl: string | null
  order: number
  isActive: boolean
}

interface FormData {
  nameAr: string
  titleAr: string
  bio: string
  order: string
}

export function TeamTab() {
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)
  const [viewingMember, setViewingMember] = useState<TeamMember | null>(null)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [imagePreview, setImagePreview] = useState<string>("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState<FormData>({
    nameAr: "",
    titleAr: "",
    bio: "",
    order: "0",
  })

  useEffect(() => {
    fetchMembers()
  }, [])

  const fetchMembers = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/team")
      if (res.ok) {
        const data = await res.json()
        setMembers(data)
      } else {
        toast.error("فشل في تحميل الفريق")
      }
    } catch (error) {
      console.error("Failed to fetch team:", error)
      toast.error("حدث خطأ أثناء تحميل الفريق")
    } finally {
      setLoading(false)
    }
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("الرجاء اختيار صورة فقط")
      return
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast.error("حجم الصورة يجب أن يكون أقل من 2 ميجابايت")
      return
    }

    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const uploadImage = async (): Promise<string | null> => {
    if (!imageFile) return null

    setUploadingImage(true)
    try {
      const formData = new FormData()
      formData.append("file", imageFile)

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      })

      if (res.ok) {
        const data = await res.json()
        return data.url
      } else {
        toast.error("فشل في رفع الصورة")
        return null
      }
    } catch (error) {
      console.error("Failed to upload image:", error)
      toast.error("حدث خطأ أثناء رفع الصورة")
      return null
    } finally {
      setUploadingImage(false)
    }
  }

  const openAddModal = () => {
    setEditingMember(null)
    setFormData({
      nameAr: "",
      titleAr: "",
      bio: "",
      order: String(members.length),
    })
    setImagePreview("")
    setImageFile(null)
    setShowModal(true)
  }

  const openEditModal = (member: TeamMember) => {
    setEditingMember(member)
    setFormData({
      nameAr: member.nameAr,
      titleAr: member.titleAr,
      bio: member.bio || "",
      order: member.order.toString(),
    })
    setImagePreview(member.imageUrl || "")
    setImageFile(null)
    setShowModal(true)
  }

  const openViewModal = (member: TeamMember) => {
    setViewingMember(member)
    setShowViewModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingMember(null)
    setImagePreview("")
    setImageFile(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    let imageUrl = editingMember?.imageUrl || null

    // Upload new image if selected
    if (imageFile) {
      const uploadedUrl = await uploadImage()
      if (uploadedUrl) {
        imageUrl = uploadedUrl
      }
    }

    const payload = {
      ...(editingMember && { id: editingMember.id }),
      nameAr: formData.nameAr,
      titleAr: formData.titleAr,
      bio: formData.bio || null,
      imageUrl,
      order: parseInt(formData.order) || 0,
    }

    try {
      const res = await fetch("/api/admin/team", {
        method: editingMember ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        toast.success(editingMember ? "تم تحديث العضو" : "تم إضافة العضو")
        fetchMembers()
        closeModal()
      } else {
        const error = await res.json()
        toast.error(error.error || "فشل في حفظ العضو")
      }
    } catch (error) {
      console.error("Failed to save member:", error)
      toast.error("حدث خطأ أثناء الحفظ")
    }
  }

  const toggleActive = async (id: string, currentState: boolean) => {
    try {
      const res = await fetch("/api/admin/team", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive: !currentState }),
      })
      if (res.ok) {
        toast.success("تم تحديث الحالة")
        fetchMembers()
      }
    } catch (error) {
      console.error("Failed to toggle member:", error)
      toast.error("فشل في تحديث الحالة")
    }
  }

  const deleteMember = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا العضو؟")) return

    try {
      const res = await fetch(`/api/admin/team?id=${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        toast.success("تم حذف العضو")
        fetchMembers()
      } else {
        toast.error("فشل في حذف العضو")
      }
    } catch (error) {
      console.error("Failed to delete member:", error)
      toast.error("حدث خطأ أثناء الحذف")
    }
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white">إدارة الفريق</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {members.length} {members.length === 1 ? "عضو" : "أعضاء"}
            </p>
          </div>
          <button
            onClick={openAddModal}
            className="bg-[#2d8a4e] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            إضافة عضو
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-[#0C0C0F] dark:text-white/60">جاري التحميل...</div>
        ) : members.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-[#0C0C0F] dark:text-white/20 mx-auto mb-4" />
            <p className="text-[#0C0C0F] dark:text-white/60">لا يوجد أعضاء</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member) => (
              <div
                key={member.id}
                className="bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-xl p-6 flex flex-col"
              >
                <div className="relative w-24 h-24 mx-auto mb-4">
                  {member.imageUrl ? (
                    <img
                      src={member.imageUrl}
                      alt={member.nameAr}
                      className="w-full h-full object-cover rounded-full border-4 border-white dark:border-[#2A2A2A]"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-[#2d8a4e] to-[#246d3d] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                      {member.nameAr.charAt(0)}
                    </div>
                  )}
                </div>
                
                <div className="text-center mb-4 flex-1">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <h3 className="font-bold text-[#0C0C0F] dark:text-white text-lg">
                      {member.nameAr}
                    </h3>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        member.isActive
                          ? "bg-[#2d8a4e]/20 text-[#2d8a4e] dark:bg-[#2d8a4e]/30 dark:text-[#a5fe3d]"
                          : "bg-[#0C0C0F]/10 text-[#0C0C0F] dark:bg-[#2A2A2A] dark:text-white/60"
                      }`}
                    >
                      {member.isActive ? "نشط" : "معطل"}
                    </span>
                  </div>
                  <p className="text-sm text-[#2d8a4e] dark:text-[#a5fe3d] font-medium mb-2">
                    {member.titleAr}
                  </p>
                  {member.bio && (
                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                      {member.bio}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-center gap-2 pt-4 border-t border-[#E5E7EB] dark:border-[#2A2A2A]">
                  <button
                    onClick={() => openViewModal(member)}
                    className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                    title="عرض"
                  >
                    <Eye className="w-5 h-5 text-[#0C0C0F] dark:text-white/60" />
                  </button>
                  <button
                    onClick={() => toggleActive(member.id, member.isActive)}
                    className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                    title={member.isActive ? "إخفاء" : "إظهار"}
                  >
                    {member.isActive ? (
                      <EyeOff className="w-5 h-5 text-[#0C0C0F] dark:text-white/60" />
                    ) : (
                      <Eye className="w-5 h-5 text-[#0C0C0F] dark:text-white/40" />
                    )}
                  </button>
                  <button
                    onClick={() => openEditModal(member)}
                    className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                    title="تعديل"
                  >
                    <Edit2 className="w-5 h-5 text-[#0C0C0F] dark:text-white/60" />
                  </button>
                  <button
                    onClick={() => deleteMember(member.id)}
                    className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                    title="حذف"
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#0C0C0F] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-[#0C0C0F] border-b border-[#E5E7EB] dark:border-[#2A2A2A] p-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#0C0C0F] dark:text-white">
                {editingMember ? "تعديل العضو" : "إضافة عضو جديد"}
              </h3>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#0C0C0F] dark:text-white" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  صورة العضو
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingImage}
                  className="w-full px-4 py-3 border-2 border-dashed border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg hover:border-[#2d8a4e] transition-colors flex items-center justify-center gap-2 font-bold text-[#0C0C0F] dark:text-white"
                >
                  <Upload className="w-5 h-5" />
                  {uploadingImage ? "جاري الرفع..." : "اختر صورة من الجهاز"}
                </button>
                {imagePreview && (
                  <div className="mt-4 relative w-32 h-32 mx-auto">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-full"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview("")
                        setImageFile(null)
                      }}
                      className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                <p className="text-xs text-[#0C0C0F]/60 dark:text-white/60 mt-2 text-center">
                  صور فقط (JPG, PNG) - أقصى حجم 2 ميجابايت
                </p>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  الاسم *
                </label>
                <input
                  type="text"
                  required
                  value={formData.nameAr}
                  onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                  className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  المنصب *
                </label>
                <input
                  type="text"
                  required
                  value={formData.titleAr}
                  onChange={(e) => setFormData({ ...formData, titleAr: e.target.value })}
                  className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  placeholder="مثال: مدرب, كابتن, مساعد مدرب"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  السيرة الذاتية
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  placeholder="نبذة عن العضو، خبراته، إنجازاته..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  الترتيب
                </label>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                  className="w-full px-4 py-2 bg-white dark:bg-[#1A1A1A] text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
                <p className="text-xs text-[#0C0C0F]/60 dark:text-white/60 mt-1">
                  الترتيب 0 = القائد/الكابتن (سيظهر كبطاقة مميزة)
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2 bg-transparent text-[#0C0C0F] dark:text-white border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg font-bold hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={uploadingImage}
                  className="px-6 py-2 bg-[#2d8a4e] text-white rounded-lg font-bold hover:bg-[#246d3d] transition-colors disabled:opacity-50"
                >
                  {editingMember ? "حفظ التعديلات" : "إضافة"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {showViewModal && viewingMember && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#0C0C0F] rounded-xl max-w-lg w-full">
            <div className="p-6 border-b border-[#E5E7EB] dark:border-[#2A2A2A] flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#0C0C0F] dark:text-white">تفاصيل العضو</h3>
              <button
                onClick={() => setShowViewModal(false)}
                className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#0C0C0F] dark:text-white" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="relative w-32 h-32 mx-auto mb-4">
                {viewingMember.imageUrl ? (
                  <img
                    src={viewingMember.imageUrl}
                    alt={viewingMember.nameAr}
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-[#2d8a4e] flex items-center justify-center text-white text-4xl font-bold">
                    {viewingMember.nameAr.charAt(0)}
                  </div>
                )}
              </div>

              <div className="text-center">
                <h4 className="text-2xl font-bold text-[#0C0C0F] dark:text-white mb-2">
                  {viewingMember.nameAr}
                </h4>
                <p className="text-lg text-[#2d8a4e] dark:text-[#2d8a4e] font-medium mb-4">
                  {viewingMember.titleAr}
                </p>
                <span
                  className={`inline-block text-xs px-3 py-1 rounded-full ${
                    viewingMember.isActive
                      ? "bg-[#2d8a4e]/20 text-[#2d8a4e] dark:bg-[#2d8a4e]/30 dark:text-[#2d8a4e]"
                      : "bg-[#0C0C0F]/10 text-[#0C0C0F] dark:bg-white/10 dark:text-white/60"
                  }`}
                >
                  {viewingMember.isActive ? "نشط" : "معطل"}
                </span>
              </div>

              {viewingMember.bio && (
                <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#2A2A2A]">
                  <h5 className="font-bold text-[#0C0C0F] dark:text-white mb-2">السيرة الذاتية:</h5>
                  <p className="text-[#0C0C0F] dark:text-white/80 leading-relaxed whitespace-pre-wrap">
                    {viewingMember.bio}
                  </p>
                </div>
              )}

              <div className="pt-4 flex justify-end gap-2">
                <button
                  onClick={() => {
                    setShowViewModal(false)
                    openEditModal(viewingMember)
                  }}
                  className="px-4 py-2 bg-[#2d8a4e] text-white rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  تعديل
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
