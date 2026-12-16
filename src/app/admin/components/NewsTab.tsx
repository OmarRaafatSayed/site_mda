"use client"

import { useState, useEffect } from "react"
import { Plus, Edit2, Trash2, Eye, EyeOff, X, Newspaper } from "lucide-react"
import { toast } from "sonner"

interface NewsArticle {
  id: string
  titleAr: string
  titleEn: string | null
  contentAr: string
  contentEn: string | null
  imageUrl: string | null
  category: string
  publishedAt: string
  isActive: boolean
}

interface FormData {
  titleAr: string
  titleEn: string
  contentAr: string
  contentEn: string
  imageUrl: string
  category: string
}

export function NewsTab() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<string>("")
  const [formData, setFormData] = useState<FormData>({
    titleAr: "",
    titleEn: "",
    contentAr: "",
    contentEn: "",
    imageUrl: "",
    category: "news",
  })

  useEffect(() => {
    fetchArticles()
  }, [categoryFilter])

  const fetchArticles = async () => {
    setLoading(true)
    try {
      const url = categoryFilter 
        ? `/api/admin/news?category=${categoryFilter}`
        : "/api/admin/news"
      const res = await fetch(url)
      if (res.ok) {
        const data = await res.json()
        setArticles(data)
      } else {
        toast.error("فشل في تحميل الأخبار")
      }
    } catch (error) {
      console.error("Failed to fetch articles:", error)
      toast.error("حدث خطأ أثناء تحميل الأخبار")
    } finally {
      setLoading(false)
    }
  }

  const openAddModal = () => {
    setEditingArticle(null)
    setFormData({
      titleAr: "",
      titleEn: "",
      contentAr: "",
      contentEn: "",
      imageUrl: "",
      category: "news",
    })
    setShowModal(true)
  }

  const openEditModal = (article: NewsArticle) => {
    setEditingArticle(article)
    setFormData({
      titleAr: article.titleAr,
      titleEn: article.titleEn || "",
      contentAr: article.contentAr,
      contentEn: article.contentEn || "",
      imageUrl: article.imageUrl || "",
      category: article.category,
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingArticle(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const payload = {
      ...(editingArticle && { id: editingArticle.id }),
      titleAr: formData.titleAr,
      titleEn: formData.titleEn || null,
      contentAr: formData.contentAr,
      contentEn: formData.contentEn || null,
      imageUrl: formData.imageUrl || null,
      category: formData.category,
    }

    try {
      const res = await fetch("/api/admin/news", {
        method: editingArticle ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        toast.success(editingArticle ? "تم تحديث الخبر بنجاح" : "تم إضافة الخبر بنجاح")
        fetchArticles()
        closeModal()
      } else {
        const error = await res.json()
        toast.error(error.error || "فشل في حفظ الخبر")
      }
    } catch (error) {
      console.error("Failed to save article:", error)
      toast.error("حدث خطأ أثناء الحفظ")
    }
  }

  const toggleActive = async (id: string, currentState: boolean) => {
    try {
      const res = await fetch("/api/admin/news", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive: !currentState }),
      })
      if (res.ok) {
        toast.success("تم تحديث الحالة")
        fetchArticles()
      }
    } catch (error) {
      console.error("Failed to toggle article:", error)
      toast.error("فشل في تحديث الحالة")
    }
  }

  const deleteArticle = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا الخبر؟")) return

    try {
      const res = await fetch(`/api/admin/news?id=${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        toast.success("تم حذف الخبر بنجاح")
        fetchArticles()
      } else {
        toast.error("فشل في حذف الخبر")
      }
    } catch (error) {
      console.error("Failed to delete article:", error)
      toast.error("حدث خطأ أثناء الحذف")
    }
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0C0C0F]">إدارة الأخبار</h2>
            <p className="text-sm text-[#0C0C0F]/60 mt-1">
              {articles.length} {articles.length === 1 ? "خبر" : "أخبار"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            >
              <option value="">كل الفئات</option>
              <option value="news">أخبار</option>
              <option value="magazine">مجلة</option>
            </select>
            <button
              onClick={openAddModal}
              className="bg-[#2d8a4e] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              إضافة خبر
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-[#0C0C0F]/60">جاري التحميل...</div>
        ) : articles.length === 0 ? (
          <div className="text-center py-12">
            <Newspaper className="w-16 h-16 text-[#0C0C0F]/20 mx-auto mb-4" />
            <p className="text-[#0C0C0F]/60">لا توجد أخبار</p>
          </div>
        ) : (
          <div className="space-y-4">
            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-[#F5F5F5] rounded-lg p-6 flex flex-col md:flex-row md:items-start gap-4"
              >
                {article.imageUrl && (
                  <img
                    src={article.imageUrl}
                    alt={article.titleAr}
                    className="w-full md:w-32 h-32 object-cover rounded-lg"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-[#0C0C0F] text-lg">
                      {article.titleAr}
                    </h3>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        article.isActive
                          ? "bg-[#2d8a4e]/20 text-[#2d8a4e]"
                          : "bg-[#0C0C0F]/10 text-[#0C0C0F]/60"
                      }`}
                    >
                      {article.isActive ? "نشط" : "معطل"}
                    </span>
                    <span className="text-xs px-2 py-1 rounded-full bg-[#c9c5b2]/30 text-[#0C0C0F]">
                      {article.category === "news" ? "خبر" : "مجلة"}
                    </span>
                  </div>
                  <p className="text-sm text-[#0C0C0F]/60 line-clamp-2 mb-2">
                    {article.contentAr}
                  </p>
                  <p className="text-xs text-[#0C0C0F]/40">
                    {new Date(article.publishedAt).toLocaleDateString("ar-EG")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleActive(article.id, article.isActive)}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    {article.isActive ? (
                      <Eye className="w-5 h-5 text-[#2d8a4e]" />
                    ) : (
                      <EyeOff className="w-5 h-5 text-[#0C0C0F]/40" />
                    )}
                  </button>
                  <button
                    onClick={() => openEditModal(article)}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    <Edit2 className="w-5 h-5 text-[#0C0C0F]/60" />
                  </button>
                  <button
                    onClick={() => deleteArticle(article.id)}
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
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-[#0C0C0F]/10 p-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#0C0C0F]">
                {editingArticle ? "تعديل الخبر" : "إضافة خبر جديد"}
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
                  الفئة *
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                >
                  <option value="news">خبر</option>
                  <option value="magazine">مجلة</option>
                </select>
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
                  المحتوى بالعربية *
                </label>
                <textarea
                  required
                  value={formData.contentAr}
                  onChange={(e) => setFormData({ ...formData, contentAr: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                  المحتوى بالإنجليزية
                </label>
                <textarea
                  value={formData.contentEn}
                  onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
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
                  {editingArticle ? "حفظ التعديلات" : "إضافة"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
