"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Eye, EyeOff, X, Newspaper, Star, Search, ExternalLink } from "lucide-react";
import { toast } from "sonner";

interface NewsArticle {
  id: string;
  titleAr: string;
  titleEn: string | null;
  slug: string;
  excerptAr: string;
  excerptEn: string | null;
  contentAr: string;
  contentEn: string | null;
  imageUrl: string | null;
  category: string;
  tags: string[];
  author: string;
  authorRole: string | null;
  authorImage: string | null;
  isFeatured: boolean;
  isActive: boolean;
  publishedAt: string;
  readTime: number;
  seoTitle: string | null;
  seoDescription: string | null;
}

interface FormData {
  titleAr: string;
  titleEn: string;
  slug: string;
  excerptAr: string;
  excerptEn: string;
  contentAr: string;
  contentEn: string;
  imageUrl: string;
  category: string;
  tags: string;
  author: string;
  authorRole: string;
  authorImage: string;
  isFeatured: boolean;
  readTime: number;
  seoTitle: string;
  seoDescription: string;
}

export function NewsTab() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [formData, setFormData] = useState<FormData>({
    titleAr: "",
    titleEn: "",
    slug: "",
    excerptAr: "",
    excerptEn: "",
    contentAr: "",
    contentEn: "",
    imageUrl: "",
    category: "news",
    tags: "",
    author: "فريق التحرير",
    authorRole: "محرر",
    authorImage: "",
    isFeatured: false,
    readTime: 5,
    seoTitle: "",
    seoDescription: "",
  });

  useEffect(() => {
    fetchArticles();
  }, [categoryFilter]);

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const url = categoryFilter
        ? `/api/admin/news?category=${categoryFilter}`
        : "/api/admin/news";
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setArticles(data);
      } else {
        toast.error("فشل في تحميل الأخبار");
      }
    } catch (error) {
      console.error("Failed to fetch articles:", error);
      toast.error("حدث خطأ أثناء تحميل الأخبار");
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[\s\W-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / wordsPerMinute));
  };

  const openAddModal = () => {
    setEditingArticle(null);
    setFormData({
      titleAr: "",
      titleEn: "",
      slug: "",
      excerptAr: "",
      excerptEn: "",
      contentAr: "",
      contentEn: "",
      imageUrl: "",
      category: "news",
      tags: "",
      author: "فريق التحرير",
      authorRole: "محرر",
      authorImage: "",
      isFeatured: false,
      readTime: 5,
      seoTitle: "",
      seoDescription: "",
    });
    setShowModal(true);
  };

  const openEditModal = (article: NewsArticle) => {
    setEditingArticle(article);
    setFormData({
      titleAr: article.titleAr,
      titleEn: article.titleEn || "",
      slug: article.slug || "",
      excerptAr: article.excerptAr || "",
      excerptEn: article.excerptEn || "",
      contentAr: article.contentAr,
      contentEn: article.contentEn || "",
      imageUrl: article.imageUrl || "",
      category: article.category,
      tags: article.tags?.join(", ") || "",
      author: article.author || "فريق التحرير",
      authorRole: article.authorRole || "محرر",
      authorImage: article.authorImage || "",
      isFeatured: article.isFeatured || false,
      readTime: article.readTime || 5,
      seoTitle: article.seoTitle || "",
      seoDescription: article.seoDescription || "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingArticle(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Auto-generate slug if empty
    const finalSlug = formData.slug || generateSlug(formData.titleAr);

    // Auto-calculate read time
    const finalReadTime = formData.readTime || calculateReadTime(formData.contentAr);

    // Parse tags
    const tagsArray = formData.tags
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const payload = {
      ...(editingArticle && { id: editingArticle.id }),
      titleAr: formData.titleAr,
      titleEn: formData.titleEn || null,
      slug: finalSlug,
      excerptAr: formData.excerptAr,
      excerptEn: formData.excerptEn || null,
      contentAr: formData.contentAr,
      contentEn: formData.contentEn || null,
      imageUrl: formData.imageUrl || null,
      category: formData.category,
      tags: tagsArray,
      author: formData.author,
      authorRole: formData.authorRole || null,
      authorImage: formData.authorImage || null,
      isFeatured: formData.isFeatured,
      readTime: finalReadTime,
      seoTitle: formData.seoTitle || null,
      seoDescription: formData.seoDescription || null,
    };

    try {
      const res = await fetch("/api/admin/news", {
        method: editingArticle ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success(editingArticle ? "تم تحديث المقال بنجاح" : "تم إضافة المقال بنجاح");
        fetchArticles();
        closeModal();
      } else {
        const error = await res.json();
        toast.error(error.error || "فشل في حفظ المقال");
      }
    } catch (error) {
      console.error("Failed to save article:", error);
      toast.error("حدث خطأ أثناء الحفظ");
    }
  };

  const toggleActive = async (id: string, currentState: boolean) => {
    try {
      const res = await fetch("/api/admin/news", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive: !currentState }),
      });
      if (res.ok) {
        toast.success("تم تحديث الحالة");
        fetchArticles();
      }
    } catch (error) {
      console.error("Failed to toggle article:", error);
      toast.error("فشل في تحديث الحالة");
    }
  };

  const toggleFeatured = async (id: string, currentState: boolean) => {
    try {
      const res = await fetch("/api/admin/news", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isFeatured: !currentState }),
      });
      if (res.ok) {
        toast.success(currentState ? "تم إلغاء التمييز" : "تم تمييز المقال");
        fetchArticles();
      }
    } catch (error) {
      console.error("Failed to toggle featured:", error);
      toast.error("فشل في التحديث");
    }
  };

  const deleteArticle = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا المقال؟")) return;

    try {
      const res = await fetch(`/api/admin/news?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("تم حذف المقال بنجاح");
        fetchArticles();
      } else {
        toast.error("فشل في حذف المقال");
      }
    } catch (error) {
      console.error("Failed to delete article:", error);
      toast.error("حدث خطأ أثناء الحذف");
    }
  };

  const filteredArticles = articles.filter((article) =>
    article.titleAr.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0C0C0F]">إدارة المجلة</h2>
            <p className="text-sm text-[#0C0C0F]/60 mt-1">
              {filteredArticles.length} {filteredArticles.length === 1 ? "مقال" : "مقالات"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0C0C0F]/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="بحث..."
                className="pr-10 pl-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            >
              <option value="">كل الفئات</option>
              <option value="news">أخبار</option>
              <option value="magazine">مجلة</option>
              <option value="training">تدريب</option>
              <option value="nutrition">تغذية</option>
              <option value="health">صحة</option>
            </select>
            <button
              onClick={openAddModal}
              className="bg-[#2d8a4e] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              إضافة مقال
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-[#0C0C0F]/60">جاري التحميل...</div>
        ) : filteredArticles.length === 0 ? (
          <div className="text-center py-12">
            <Newspaper className="w-16 h-16 text-[#0C0C0F]/20 mx-auto mb-4" />
            <p className="text-[#0C0C0F]/60">لا توجد مقالات</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="bg-[#F5F5F5] rounded-lg p-6 flex flex-col md:flex-row md:items-start gap-4"
              >
                {article.imageUrl && (
                  <img
                    src={article.imageUrl}
                    alt={article.titleAr}
                    className="w-full md:w-40 h-32 object-cover rounded-lg"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="font-bold text-[#0C0C0F] text-lg">{article.titleAr}</h3>
                    {article.isFeatured && (
                      <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-[#a5fe3d] text-[#0C0C0F] font-bold">
                        <Star className="w-3 h-3" />
                        مميز
                      </span>
                    )}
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
                      {article.category}
                    </span>
                  </div>
                  {article.excerptAr && (
                    <p className="text-sm text-[#0C0C0F]/60 line-clamp-2 mb-2">
                      {article.excerptAr}
                    </p>
                  )}
                  <div className="flex items-center gap-4 text-xs text-[#0C0C0F]/40">
                    <span>{article.author}</span>
                    <span>•</span>
                    <span>{new Date(article.publishedAt).toLocaleDateString("ar-EG")}</span>
                    <span>•</span>
                    <span>{article.readTime} دقائق</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleFeatured(article.id, article.isFeatured)}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                    title={article.isFeatured ? "إلغاء التمييز" : "تمييز المقال"}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        article.isFeatured ? "text-[#a5fe3d] fill-[#a5fe3d]" : "text-[#0C0C0F]/40"
                      }`}
                    />
                  </button>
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
                  <a
                    href={`/magazine/${article.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    <ExternalLink className="w-5 h-5 text-[#0C0C0F]/60" />
                  </a>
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-5xl w-full my-8">
            <div className="sticky top-0 bg-white border-b border-[#0C0C0F]/10 p-6 flex items-center justify-between rounded-t-xl">
              <h3 className="text-xl font-bold text-[#0C0C0F]">
                {editingArticle ? "تعديل المقال" : "إضافة مقال جديد"}
              </h3>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-[#F5F5F5] rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[calc(90vh-120px)] overflow-y-auto">
              {/* Basic Info */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#0C0C0F] border-b pb-2">المعلومات الأساسية</h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                      العنوان بالعربية *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.titleAr}
                      onChange={(e) => {
                        setFormData({ ...formData, titleAr: e.target.value });
                        if (!editingArticle && !formData.slug) {
                          setFormData((prev) => ({
                            ...prev,
                            titleAr: e.target.value,
                            slug: generateSlug(e.target.value),
                          }));
                        }
                      }}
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
                    Slug (رابط المقال) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e] font-mono text-sm"
                    placeholder="article-slug-here"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">
                    معاينة الرابط: /magazine/{formData.slug || "..."}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    الملخص بالعربية *
                  </label>
                  <textarea
                    required
                    value={formData.excerptAr}
                    onChange={(e) => setFormData({ ...formData, excerptAr: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    placeholder="ملخص قصير للمقال (2-3 أسطر)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    الملخص بالإنجليزية
                  </label>
                  <textarea
                    value={formData.excerptEn}
                    onChange={(e) => setFormData({ ...formData, excerptEn: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#0C0C0F] border-b pb-2">المحتوى</h4>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    المحتوى بالعربية *
                  </label>
                  <textarea
                    required
                    value={formData.contentAr}
                    onChange={(e) => {
                      const content = e.target.value;
                      setFormData({
                        ...formData,
                        contentAr: content,
                        readTime: calculateReadTime(content),
                      });
                    }}
                    rows={12}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e] font-mono text-sm"
                    placeholder="محتوى المقال الكامل (يمكن استخدام Markdown: ## للعناوين، > للاقتباسات)"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">
                    وقت القراءة المحسوب: {calculateReadTime(formData.contentAr)} دقائق
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    المحتوى بالإنجليزية
                  </label>
                  <textarea
                    value={formData.contentEn}
                    onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })}
                    rows={12}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e] font-mono text-sm"
                  />
                </div>
              </div>

              {/* Media & Categorization */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#0C0C0F] border-b pb-2">الوسائط والتصنيف</h4>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    رابط الصورة البارزة
                  </label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.imageUrl && (
                    <img
                      src={formData.imageUrl}
                      alt="Preview"
                      className="mt-2 w-full max-w-sm h-32 object-cover rounded-lg"
                    />
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                      <option value="news">أخبار</option>
                      <option value="magazine">مجلة</option>
                      <option value="training">تدريب</option>
                      <option value="nutrition">تغذية</option>
                      <option value="health">صحة</option>
                      <option value="tournaments">بطولات</option>
                      <option value="interviews">مقابلات</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                      وقت القراءة (دقائق)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={formData.readTime}
                      onChange={(e) =>
                        setFormData({ ...formData, readTime: parseInt(e.target.value) || 5 })
                      }
                      className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    الوسوم (Tags)
                  </label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    placeholder="تدريب, تغذية, لياقة (افصل بفاصلة)"
                  />
                </div>

                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isFeatured}
                      onChange={(e) =>
                        setFormData({ ...formData, isFeatured: e.target.checked })
                      }
                      className="w-5 h-5 text-[#2d8a4e] border-[#0C0C0F]/20 rounded focus:ring-[#2d8a4e]"
                    />
                    <span className="font-bold text-[#0C0C0F] flex items-center gap-2">
                      <Star className="w-5 h-5 text-[#a5fe3d]" />
                      مقال مميز
                    </span>
                  </label>
                </div>
              </div>

              {/* Author Info */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#0C0C0F] border-b pb-2">معلومات الكاتب</h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                      اسم الكاتب *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                      المسمى الوظيفي
                    </label>
                    <input
                      type="text"
                      value={formData.authorRole}
                      onChange={(e) => setFormData({ ...formData, authorRole: e.target.value })}
                      className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                      placeholder="محرر، كاتب، مدرب..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                      صورة الكاتب (رابط)
                    </label>
                    <input
                      type="url"
                      value={formData.authorImage}
                      onChange={(e) => setFormData({ ...formData, authorImage: e.target.value })}
                      className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    />
                  </div>
                </div>
              </div>

              {/* SEO */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#0C0C0F] border-b pb-2">تحسين محركات البحث (SEO)</h4>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    عنوان SEO
                  </label>
                  <input
                    type="text"
                    value={formData.seoTitle}
                    onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    maxLength={70}
                  />
                  <p className="text-xs text-[#6B7280] mt-1">
                    {formData.seoTitle.length}/70 حرف
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    وصف SEO
                  </label>
                  <textarea
                    value={formData.seoDescription}
                    onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
                    rows={3}
                    maxLength={160}
                    className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">
                    {formData.seoDescription.length}/160 حرف
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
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
                  {editingArticle ? "حفظ التعديلات" : "نشر المقال"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
