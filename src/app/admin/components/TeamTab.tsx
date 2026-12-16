"use client"

import { useState, useEffect } from "react"
import { Plus, Edit2, Trash2, Eye, EyeOff, X, Users } from "lucide-react"
import { toast } from "sonner"

interface TeamMember {
  id: string
  nameAr: string
  nameEn: string | null
  titleAr: string
  titleEn: string | null
  bio: string | null
  imageUrl: string | null
  order: number
  isActive: boolean
}

interface FormData {
  nameAr: string
  nameEn: string
  titleAr: string
  titleEn: string
  bio: string
  imageUrl: string
  order: string
}

export function TeamTab() {
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)
  const [formData, setFormData] = useState<FormData>({
    nameAr: "",
    nameEn: "",
    titleAr: "",
    titleEn: "",
    bio: "",
    imageUrl: "",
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

  const openAddModal = () => {
    setEditingMember(null)
    setFormData({
      nameAr: "",
      nameEn: "",
      titleAr: "",
      titleEn: "",
      bio: "",
      imageUrl: "",
      order: "0",
    })
    setShowModal(true)
  }

  const openEditModal = (member: TeamMember) => {
    setEditingMember(member)
    setFormData({
      nameAr: member.nameAr,
      nameEn: member.nameEn || "",
      titleAr: member.titleAr,
      titleEn: member.titleEn || "",
      bio: member.bio || "",
      imageUrl: member.imageUrl || "",
      order: member.order.toString(),
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingMember(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const payload = {
      ...(editingMember && { id: editingMember.id }),
      nameAr: formData.nameAr,
      nameEn: formData.nameEn || null,
      titleAr: formData.titleAr,
      titleEn: formData.titleEn || null,
      bio: formData.bio || null,
      imageUrl: formData.imageUrl || null,
      order: parseInt(formData.order) || 0,
    }

    try {
      const res = await fetch("/api/admin/team", {
        method: editingMember ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        toast.success(editingMember ? "تم تحديث العضو بنجاح" : "تم إضافة العضو بنجاح")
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
        toast.success("تم حذف العضو بنجاح")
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
            <h2 className="text-2xl font-bold text-[#0C0C0F]">إدارة الفريق</h2>
            <p className="text-sm text-[#0C0C0F]/60 mt-1">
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
          <div className="text-center py-12 text-[#0C0C0F]/60">جاري التحميل...</div>
        ) : members.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-[#0C0C0F]/20 mx-auto mb-4" />
            <p className="text-[#0C0C0F]/60">لا يوجد أعضاء</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member) => (
              <div
                key={member.id}
                className="bg-[#F5F5F5] rounded-xl p-6 flex flex-col"
              >
                {member.imageUrl && (
                  <img
                    src={member.imageUrl}
                    alt={member.nameAr}
                    className="w-24 h-24 object-cover rounded-full mx-auto mb-4"
                  />
                )}
                <div className="text-center mb-4">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <h3 className="font-bold text-[#0C0C0F] text-lg">
                      {member.nameAr}
                    </h3>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        member.isActive
                          ? "bg-[#2d8a4e]/20 text-[#2d8a4e]"
                          : "bg-[#0C0C0F]/10 text-[#0C0C0F]/60"
                      }`}
                    >
                      {member.isActive ? "نشط" : "معطل"}
                    </span>
                  </div>
                  <p className="text-sm text-[#2d8a4e] font-medium mb-2">
                    {member.titleAr}
                  </p>
                  {member.bio && (
                    <p className="text-xs text-[#0C0C0F]/60 line-clamp-2">
                      {member.bio}
                    </p>
                  )}
                </div>

                <div className="mt-auto flex items-center justify-center gap-2 pt-4 border-t border-[#0C0C0F]/10">
                  <button
                    onClick={() => toggleActive(member.id, member.isActive)}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    {member.isActive ? (
                      <Eye className="w-5 h-5 text-[#2d8a4e]" />
                    ) : (
                      <EyeOff className="w-5 h-5 text-[#0C0C0F]/40" />
                    )}
                  </button>
                  <button
                    onClick={() => openEditModal(member)}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    <Edit2 className="w-5 h-5 text-[#0C0C0F]/60" />
                  </button>
                  <button
                    onClick={() => deleteMember(member.id)}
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-[#0C0C0F]/10 p-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#0C0C0F]">
                {editingMember ? "تعديل العضو" : "إضافة عضو جديد"}
              </h3>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-[#F5F5F5] rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    الاسم بالعربية *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nameAr}
                    onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    الاسم بالإنجليزية
                  </label>
                  <input
                    type="text"
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    المنصب بالعربية *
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
                    المنصب بالإنجليزية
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
                  السيرة الذاتية
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  {editingMember ? "حفظ التعديلات" : "إضافة"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
