"use client";

import { useState, useEffect, useRef } from "react";
import { Plus, Edit2, Trash2, Eye, EyeOff, X, Newspaper, Star, Search, ExternalLink, Upload, Settings } from "lucide-react";
import { toast } from "sonner";
import { CategoriesTab } from "./CategoriesTab";

interface NewsArticle {
  id: string;
  titleAr: string;
  slug: string | null;
  excerptAr: string;
  contentAr: string;
  imageUrl: string | null;
  category: string;
  tags: string[];
  isFeatured: boolean;
  isActive: boolean;
  publishedAt: string;
  readTime: number;
  seoTitle: string | null;
  seoDescription: string | null;
}

interface Category {
  id: string;
  nameAr: string;
  slug: string;
  isActive: boolean;
}

interface FormData {
  titleAr: string;
  slugText: string;
  excerptAr: string;
  contentAr: string;
  imageUrl: string;
  category: string;
  isFeatured: boolean;
  readTime: number;
  seoTitle: string;
  seoDescription: string;
}

export function NewsTab() {
  const [activeTab, setActiveTab] = useState<"articles" | "categories">("articles");
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<FormData>({
    titleAr: "",
    slugText: "",
    excerptAr: "",
    contentAr: "",
    imageUrl: "",
    category: "",
    isFeatured: false,
    readTime: 5,
    seoTitle: "",
    seoDescription: "",
  });

  useEffect(() => {
    fetchArticles();
    fetchCategories();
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
      }
    } catch (error) {
      console.error("Failed to fetch articles:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/admin/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(data.filter((c: Category) => c.isActive));
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  const generateSlug = (text: string) => {
    return text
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

  const extractTags = (content: string): string[] => {
    const keywords = [
      "تدريب",
      "لياقة",
      "تغذية",
      "صحة",
      "كرة القدم",
      "بطولات",
      "مقابلات",
      "تمارين",
      "لاعبين",
      "مدربين",
      "أطفال",
      "شباب",
      "نادي",
    ];

    const foundTags: string[] = [];
    const lowerContent = content.toLowerCase();

    keywords.forEach((keyword) => {
      if (lowerContent.includes(keyword) && !foundTags.includes(keyword)) {
        foundTags.push(keyword);
      }
    });

    return foundTags.slice(0, 5);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setFormData((prev) => ({ ...prev, imageUrl: data.url }));
        toast.success("تم رفع الصورة بنجاح");
      } else {
        toast.error("فشل في رفع الصورة");
      }
    } catch (error) {
      console.error("Failed to upload image:", error);
      toast.error("حدث خطأ أثناء رفع الصورة");
    } finally {
      setUploadingImage(false);
    }
  };

  const openAddModal = () => {
    setEditingArticle(null);
    setFormData({
      titleAr: "",
      slugText: "",
      excerptAr: "",
      contentAr: "",
      imageUrl: "",
      category: categories[0]?.slug || "",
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
      slugText: article.slug || "",
      excerptAr: article.excerptAr || "",
      contentAr: article.contentAr,
      imageUrl: article.imageUrl || "",
      category: article.category,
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

    const slug = generateSlug(formData.slugText || formData.titleAr);
    const readTime = calculateReadTime(formData.contentAr);
    const tags = extractTags(formData.contentAr);

    const payload = {
      ...(editingArticle && { id: editingArticle.id }),
      titleAr: formData.titleAr,
      slug,
      excerptAr: formData.excerptAr,
      contentAr: formData.contentAr,
      imageUrl: formData.imageUrl || null,
      category: formData.category,
      tags,
      isFeatured: formData.isFeatured,
      readTime,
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
        toast.success(editingArticle ? "تم تحديث المقال" : "تم إضافة المقال");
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
        toast.success("تم حذف المقال");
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

  const getCategoryName = (slug: string) => {
    return categories.find((c) => c.slug === slug)?.nameAr || slug;
  };

  return (
    <>
      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-[#E5E7EB] dark:border-[#2A2A2A] pb-4">
        <button
          onClick={() => setActiveTab("articles")}
          className={`px-6 py-2 rounded-lg font-bold transition-colors flex items-center gap-2 ${
            activeTab === "articles"
              ? "bg-[#2d8a4e] text-white"
              : "bg-[#F5F5F5] text-[#0C0C0F] dark:text-white/60 hover:bg-[#0C0C0F]/10"
          }`}
        >
          <Newspaper className="w-5 h-5" />
          المقالات
        </button>
        <button
          onClick={() => setActiveTab("categories")}
          className={`px-6 py-2 rounded-lg font-bold transition-colors flex items-center gap-2 ${
            activeTab === "categories"
              ? "bg-[#2d8a4e] text-white"
              : "bg-[#F5F5F5] text-[#0C0C0F] dark:text-white/60 hover:bg-[#0C0C0F]/10"
          }`}
        >
          <Settings className="w-5 h-5" />
          الفئات
        </button>
      </div>

      {/* Content */}
      {activeTab === "categories" ? (
        <CategoriesTab />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white">إدارة المجلة</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {filteredArticles.length} {filteredArticles.length === 1 ? "مقال" : "مقالات"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0C0C0F] dark:text-white/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث..."
                  className="pr-10 pl-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
              >
                <option value="">كل الفئات</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.nameAr}
                  </option>
                ))}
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
            <div className="text-center py-12 text-[#0C0C0F] dark:text-white/60">جاري التحميل...</div>
          ) : filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <Newspaper className="w-16 h-16 text-[#0C0C0F] dark:text-white/20 mx-auto mb-4" />
              <p className="text-[#0C0C0F] dark:text-white/60">لا توجد مقالات</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg p-6 flex flex-col md:flex-row md:items-start gap-4"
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
                        <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-[#a5fe3d] text-[#0C0C0F] dark:text-white font-bold">
                          <Star className="w-3 h-3" />
                          مميز
                        </span>
                      )}
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          article.isActive
                            ? "bg-[#2d8a4e]/20 text-[#2d8a4e]"
                            : "bg-[#0C0C0F]/10 text-[#0C0C0F] dark:text-white/60"
                        }`}
                      >
                        {article.isActive ? "نشط" : "معطل"}
                      </span>
                      <span className="text-xs px-2 py-1 rounded-full bg-[#c9c5b2]/30 text-[#0C0C0F] dark:text-white">
                        {getCategoryName(article.category)}
                      </span>
                    </div>
                    {article.excerptAr && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                        {article.excerptAr}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-[#0C0C0F] dark:text-white/40 mb-2">
                      <span>{new Date(article.publishedAt).toLocaleDateString("ar-EG")}</span>
                      <span>•</span>
                      <span>{article.readTime} دقائق</span>
                    </div>
                    {article.tags && article.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {article.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-1 rounded-full bg-white dark:bg-[#1A1A1A] text-[#6B7280]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleFeatured(article.id, article.isFeatured)}
                      className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                      title={article.isFeatured ? "إلغاء التمييز" : "تمييز المقال"}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          article.isFeatured
                            ? "text-[#a5fe3d] fill-[#a5fe3d]"
                            : "text-[#0C0C0F] dark:text-white/40"
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => toggleActive(article.id, article.isActive)}
                      className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                    >
                      {article.isActive ? (
                        <Eye className="w-5 h-5 text-[#2d8a4e]" />
                      ) : (
                        <EyeOff className="w-5 h-5 text-[#0C0C0F] dark:text-white/40" />
                      )}
                    </button>
                    <a
                      href={`/magazine/${article.slug || article.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 text-[#0C0C0F] dark:text-white/60" />
                    </a>
                    <button
                      onClick={() => openEditModal(article)}
                      className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                    >
                      <Edit2 className="w-5 h-5 text-[#0C0C0F] dark:text-white/60" />
                    </button>
                    <button
                      onClick={() => deleteArticle(article.id)}
                      className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#1A1A1A] rounded-xl max-w-4xl w-full my-8">
            <div className="sticky top-0 bg-white border-b border-[#E5E7EB] dark:border-[#2A2A2A] p-6 flex items-center justify-between rounded-t-xl">
              <h3 className="text-xl font-bold text-[#0C0C0F] dark:text-white">
                {editingArticle ? "تعديل المقال" : "إضافة مقال جديد"}
              </h3>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[calc(90vh-120px)] overflow-y-auto">
              {/* Basic Info */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#0C0C0F] border-b pb-2">المعلومات الأساسية</h4>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    العنوان *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.titleAr}
                    onChange={(e) => setFormData({ ...formData, titleAr: e.target.value })}
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    رابط المقال (Slug) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slugText}
                    onChange={(e) => setFormData({ ...formData, slugText: e.target.value })}
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    placeholder="اكتب النص هنا بالعربي أو الإنجليزي"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">
                    معاينة: /magazine/{generateSlug(formData.slugText || formData.titleAr)}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    الملخص *
                  </label>
                  <textarea
                    required
                    value={formData.excerptAr}
                    onChange={(e) => setFormData({ ...formData, excerptAr: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    placeholder="ملخص قصير للمقال (2-3 أسطر)"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#0C0C0F] border-b pb-2">المحتوى</h4>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    المحتوى *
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
                    rows={15}
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e] font-mono text-sm"
                    placeholder="محتوى المقال (يمكن استخدام ## للعناوين، > للاقتباسات)"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">
                    وقت القراءة: {calculateReadTime(formData.contentAr)} دقائق • الوسوم:{" "}
                    {extractTags(formData.contentAr).join(", ") || "لا توجد"}
                  </p>
                </div>
              </div>

              {/* Media */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#0C0C0F] border-b pb-2">الصورة البارزة</h4>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                    رفع صورة من الجهاز
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingImage}
                    className="w-full px-4 py-3 border-2 border-dashed border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg hover:border-[#2d8a4e] transition-colors flex items-center justify-center gap-2 font-bold text-gray-600 dark:text-gray-400"
                  >
                    <Upload className="w-5 h-5" />
                    {uploadingImage ? "جاري الرفع..." : "اضغط لرفع صورة"}
                  </button>
                  {formData.imageUrl && (
                    <div className="mt-2 relative">
                      <img
                        src={formData.imageUrl}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, imageUrl: "" })}
                        className="absolute top-2 left-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Category */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#0C0C0F] border-b pb-2">التصنيف</h4>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-[#0C0C0F] mb-2">الفئة *</label>
                    <select
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.slug}>
                          {cat.nameAr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isFeatured}
                        onChange={(e) =>
                          setFormData({ ...formData, isFeatured: e.target.checked })
                        }
                        className="w-5 h-5 text-[#2d8a4e] border-[#E5E7EB] dark:border-[#2A2A2A] rounded focus:ring-[#2d8a4e]"
                      />
                      <span className="font-bold text-[#0C0C0F] flex items-center gap-2">
                        <Star className="w-5 h-5 text-[#a5fe3d]" />
                        مقال مميز
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* SEO */}
              <div className="space-y-4">
                <h4 className="font-bold text-[#0C0C0F] border-b pb-2">تحسين محركات البحث</h4>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">عنوان SEO</label>
                  <input
                    type="text"
                    value={formData.seoTitle}
                    onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                    maxLength={70}
                  />
                  <p className="text-xs text-[#6B7280] mt-1">{formData.seoTitle.length}/70</p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] mb-2">وصف SEO</label>
                  <textarea
                    value={formData.seoDescription}
                    onChange={(e) =>
                      setFormData({ ...formData, seoDescription: e.target.value })
                    }
                    rows={3}
                    maxLength={160}
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">
                    {formData.seoDescription.length}/160
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg font-bold hover:bg-[#F5F5F5] dark:bg-[#1A1A1A] transition-colors"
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
