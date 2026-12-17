"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, X, Tag, Folder, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

interface Category {
  id: string;
  nameAr: string;
  slug: string;
  order: number;
  isActive: boolean;
}

export function CategoriesTab() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    nameAr: "",
    order: 0,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (text: string) => {
    return text.toLowerCase().trim().replace(/[\s\W-]+/g, "-");
  };

  const openAddModal = () => {
    setEditingCategory(null);
    setFormData({ nameAr: "", order: categories.length });
    setShowModal(true);
  };

  const openEditModal = (category: Category) => {
    setEditingCategory(category);
    setFormData({ nameAr: category.nameAr, order: category.order });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCategory(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const slug = generateSlug(formData.nameAr);

    const payload = {
      ...(editingCategory && { id: editingCategory.id }),
      nameAr: formData.nameAr,
      slug,
      order: formData.order,
    };

    try {
      const res = await fetch("/api/admin/categories", {
        method: editingCategory ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success(editingCategory ? "تم تحديث الفئة" : "تم إضافة الفئة");
        fetchCategories();
        closeModal();
      } else {
        toast.error("فشل في حفظ الفئة");
      }
    } catch (error) {
      console.error("Failed to save category:", error);
      toast.error("حدث خطأ أثناء الحفظ");
    }
  };

  const toggleActive = async (id: string, currentState: boolean) => {
    try {
      const res = await fetch("/api/admin/categories", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive: !currentState }),
      });
      if (res.ok) {
        toast.success("تم تحديث الحالة");
        fetchCategories();
      }
    } catch (error) {
      console.error("Failed to toggle category:", error);
      toast.error("فشل في تحديث الحالة");
    }
  };

  const deleteCategory = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذه الفئة؟")) return;

    try {
      const res = await fetch(`/api/admin/categories?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("تم حذف الفئة");
        fetchCategories();
      } else {
        toast.error("فشل في حذف الفئة");
      }
    } catch (error) {
      console.error("Failed to delete category:", error);
      toast.error("حدث خطأ أثناء الحذف");
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white">إدارة الفئات</h2>
            <p className="text-sm text-[#0C0C0F]/60 mt-1">
              {categories.length} {categories.length === 1 ? "فئة" : "فئات"}
            </p>
          </div>
          <button
            onClick={openAddModal}
            className="bg-[#2d8a4e] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            إضافة فئة
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">جاري التحميل...</div>
        ) : categories.length === 0 ? (
          <div className="text-center py-12">
            <Folder className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">لا توجد فئات</p>
          </div>
        ) : (
          <div className="space-y-3">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-[#F5F5F5] rounded-lg p-4 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-[#2d8a4e]/20 flex items-center justify-center">
                  <Tag className="w-5 h-5 text-[#2d8a4e]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#0C0C0F] dark:text-white">{category.nameAr}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">/{category.slug}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      category.isActive
                        ? "bg-[#2d8a4e]/20 text-[#2d8a4e]"
                        : "bg-[#0C0C0F]/10 text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {category.isActive ? "نشط" : "معطل"}
                  </span>
                  <button
                    onClick={() => toggleActive(category.id, category.isActive)}
                    className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                  >
                    {category.isActive ? (
                      <Eye className="w-5 h-5 text-[#2d8a4e]" />
                    ) : (
                      <EyeOff className="w-5 h-5 text-gray-500 dark:text-gray-600" />
                    )}
                  </button>
                  <button
                    onClick={() => openEditModal(category)}
                    className="p-2 hover:bg-white dark:bg-[#1A1A1A] rounded-lg transition-colors"
                  >
                    <Edit2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                  <button
                    onClick={() => deleteCategory(category.id)}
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1A1A1A] rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-[#0C0C0F]/10 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#0C0C0F] dark:text-white">
                {editingCategory ? "تعديل الفئة" : "إضافة فئة جديدة"}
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
                  اسم الفئة *
                </label>
                <input
                  type="text"
                  required
                  value={formData.nameAr}
                  onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                  placeholder="مثال: أخبار, مقالات, تدريب"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">الترتيب</label>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(e) =>
                    setFormData({ ...formData, order: parseInt(e.target.value) || 0 })
                  }
                  className="w-full px-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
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
                  {editingCategory ? "حفظ" : "إضافة"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
