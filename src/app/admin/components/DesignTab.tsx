"use client"

import { useState, useEffect } from "react"
import { Save, Upload, Eye, EyeOff, Palette } from "lucide-react"
import { toast } from "sonner"

interface SiteSettings {
  id: string
  primaryColor: string
  accentColor: string
  darkColor: string
  lightBg: string
  heroImage: string | null
  logoUrl: string | null
  whatsappNumber: string | null
  contactEmail: string | null
  contactPhone: string | null
  address: string | null
  socialLinks: {
    instagram?: string
    facebook?: string
    tiktok?: string
    youtube?: string
  } | null
  showNewsletter: boolean
  showPartners: boolean
  maintenanceMode: boolean
}

export function DesignTab() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string>("")
  const [heroFile, setHeroFile] = useState<File | null>(null)
  const [heroPreview, setHeroPreview] = useState<string>("")

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/settings")
      if (res.ok) {
        const data = await res.json()
        setSettings(data)
        setLogoPreview(data.logoUrl || "")
        setHeroPreview(data.heroImage || "")
      } else {
        toast.error("فشل تحميل الإعدادات")
      }
    } catch (error) {
      console.error("Failed to fetch settings:", error)
      toast.error("حدث خطأ أثناء التحميل")
    } finally {
      setLoading(false)
    }
  }

  const handleLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      toast.error("الملف المحدد ليس صورة")
      return
    }

    setLogoFile(file)
    setLogoPreview(URL.createObjectURL(file))
  }

  const handleHeroSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      toast.error("الملف المحدد ليس صورة")
      return
    }

    setHeroFile(file)
    setHeroPreview(URL.createObjectURL(file))
  }

  const uploadImage = async (file: File, folder: string): Promise<string | null> => {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("folder", folder)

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

  const handleSave = async () => {
    if (!settings) return

    setSaving(true)

    try {
      let logoUrl = settings.logoUrl
      let heroImage = settings.heroImage

      if (logoFile) {
        const uploadedUrl = await uploadImage(logoFile, "general")
        if (uploadedUrl) logoUrl = uploadedUrl
      }

      if (heroFile) {
        const uploadedUrl = await uploadImage(heroFile, "general")
        if (uploadedUrl) heroImage = uploadedUrl
      }

      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...settings,
          logoUrl,
          heroImage,
        }),
      })

      if (res.ok) {
        toast.success("تم حفظ الإعدادات")
        setLogoFile(null)
        setHeroFile(null)
        fetchSettings()
      } else {
        toast.error("فشل حفظ الإعدادات")
      }
    } catch (error) {
      console.error("Failed to save settings:", error)
      toast.error("حدث خطأ أثناء الحفظ")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12 text-[#0C0C0F] dark:text-white/60">جاري التحميل...</div>
  }

  if (!settings) {
    return <div className="text-center py-12 text-[#0C0C0F] dark:text-white/60">فشل تحميل الإعدادات</div>
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white">إعدادات التصميم</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            تخصيص الألوان والشعار والمحتوى المرئي
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-[#2d8a4e] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          <Save className="w-5 h-5" />
          {saving ? "جاري الحفظ..." : "حفظ الإعدادات"}
        </button>
      </div>

      {/* Colors */}
      <div className="bg-white dark:bg-[#1A1A1A] rounded-lg p-6 space-y-6">
        <h3 className="text-lg font-bold text-[#0C0C0F] dark:text-white flex items-center gap-2">
          <Palette className="w-5 h-5" />
          ألوان العلامة التجارية
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              اللون الأساسي
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value={settings.primaryColor}
                onChange={(e) =>
                  setSettings({ ...settings, primaryColor: e.target.value })
                }
                className="w-16 h-10 rounded cursor-pointer"
              />
              <input
                type="text"
                value={settings.primaryColor}
                onChange={(e) =>
                  setSettings({ ...settings, primaryColor: e.target.value })
                }
                className="flex-1 px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              اللون الثانوي
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value={settings.accentColor}
                onChange={(e) =>
                  setSettings({ ...settings, accentColor: e.target.value })
                }
                className="w-16 h-10 rounded cursor-pointer"
              />
              <input
                type="text"
                value={settings.accentColor}
                onChange={(e) =>
                  setSettings({ ...settings, accentColor: e.target.value })
                }
                className="flex-1 px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              اللون الداكن
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value={settings.darkColor}
                onChange={(e) =>
                  setSettings({ ...settings, darkColor: e.target.value })
                }
                className="w-16 h-10 rounded cursor-pointer"
              />
              <input
                type="text"
                value={settings.darkColor}
                onChange={(e) =>
                  setSettings({ ...settings, darkColor: e.target.value })
                }
                className="flex-1 px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              خلفية فاتحة
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value={settings.lightBg}
                onChange={(e) =>
                  setSettings({ ...settings, lightBg: e.target.value })
                }
                className="w-16 h-10 rounded cursor-pointer"
              />
              <input
                type="text"
                value={settings.lightBg}
                onChange={(e) =>
                  setSettings({ ...settings, lightBg: e.target.value })
                }
                className="flex-1 px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white dark:bg-[#1A1A1A] rounded-lg p-6 space-y-6">
        <h3 className="text-lg font-bold text-[#0C0C0F] dark:text-white">الصور الرئيسية</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              شعار الموقع
            </label>
            <div className="space-y-3">
              {logoPreview && (
                <div className="w-32 h-32 bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg flex items-center justify-center p-4">
                  <img
                    src={logoPreview}
                    alt="Logo"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              )}
              <label className="inline-block cursor-pointer px-4 py-2 bg-[#F5F5F5] text-[#0C0C0F] dark:text-white rounded-lg hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] transition-colors">
                <Upload className="w-4 h-4 inline mr-2" />
                اختر صورة
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoSelect}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              صورة الهيرو الرئيسية
            </label>
            <div className="space-y-3">
              {heroPreview && (
                <div className="w-full h-32 bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg overflow-hidden">
                  <img
                    src={heroPreview}
                    alt="Hero"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <label className="inline-block cursor-pointer px-4 py-2 bg-[#F5F5F5] text-[#0C0C0F] dark:text-white rounded-lg hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] transition-colors">
                <Upload className="w-4 h-4 inline mr-2" />
                اختر صورة
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleHeroSelect}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-white dark:bg-[#1A1A1A] rounded-lg p-6 space-y-6">
        <h3 className="text-lg font-bold text-[#0C0C0F] dark:text-white">معلومات الاتصال</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              رقم واتساب
            </label>
            <input
              type="text"
              value={settings.whatsappNumber || ""}
              onChange={(e) =>
                setSettings({ ...settings, whatsappNumber: e.target.value })
              }
              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
              placeholder="+20 123 456 7890"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              value={settings.contactEmail || ""}
              onChange={(e) =>
                setSettings({ ...settings, contactEmail: e.target.value })
              }
              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
              placeholder="info@mdafootball.com"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              رقم الهاتف
            </label>
            <input
              type="text"
              value={settings.contactPhone || ""}
              onChange={(e) =>
                setSettings({ ...settings, contactPhone: e.target.value })
              }
              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              العنوان
            </label>
            <input
              type="text"
              value={settings.address || ""}
              onChange={(e) =>
                setSettings({ ...settings, address: e.target.value })
              }
              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            />
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="bg-white dark:bg-[#1A1A1A] rounded-lg p-6 space-y-6">
        <h3 className="text-lg font-bold text-[#0C0C0F] dark:text-white">روابط التواصل الاجتماعي</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              Instagram
            </label>
            <input
              type="url"
              value={settings.socialLinks?.instagram || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, instagram: e.target.value },
                })
              }
              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              Facebook
            </label>
            <input
              type="url"
              value={settings.socialLinks?.facebook || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, facebook: e.target.value },
                })
              }
              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              TikTok
            </label>
            <input
              type="url"
              value={settings.socialLinks?.tiktok || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, tiktok: e.target.value },
                })
              }
              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
              YouTube
            </label>
            <input
              type="url"
              value={settings.socialLinks?.youtube || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, youtube: e.target.value },
                })
              }
              className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            />
          </div>
        </div>
      </div>

      {/* Toggles */}
      <div className="bg-white dark:bg-[#1A1A1A] rounded-lg p-6 space-y-6">
        <h3 className="text-lg font-bold text-[#0C0C0F] dark:text-white">إظهار/إخفاء الأقسام</h3>

        <div className="space-y-4">
          <label className="flex items-center justify-between p-4 bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg cursor-pointer hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] transition-colors">
            <span className="font-bold text-[#0C0C0F] dark:text-white">قسم النشرة الإخبارية</span>
            <div className="relative">
              <input
                type="checkbox"
                checked={settings.showNewsletter}
                onChange={(e) =>
                  setSettings({ ...settings, showNewsletter: e.target.checked })
                }
                className="sr-only"
              />
              <div
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.showNewsletter ? "bg-[#2d8a4e]" : "bg-[#0C0C0F]/20"
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white dark:bg-[#1A1A1A] rounded-full m-0.5 transition-transform ${
                    settings.showNewsletter ? "translate-x-6" : ""
                  }`}
                />
              </div>
            </div>
          </label>

          <label className="flex items-center justify-between p-4 bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg cursor-pointer hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] transition-colors">
            <span className="font-bold text-[#0C0C0F] dark:text-white">قسم الشركاء</span>
            <div className="relative">
              <input
                type="checkbox"
                checked={settings.showPartners}
                onChange={(e) =>
                  setSettings({ ...settings, showPartners: e.target.checked })
                }
                className="sr-only"
              />
              <div
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.showPartners ? "bg-[#2d8a4e]" : "bg-[#0C0C0F]/20"
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white dark:bg-[#1A1A1A] rounded-full m-0.5 transition-transform ${
                    settings.showPartners ? "translate-x-6" : ""
                  }`}
                />
              </div>
            </div>
          </label>

          <label className="flex items-center justify-between p-4 bg-amber-50 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-100 transition-colors">
            <div>
              <span className="font-bold text-amber-900 block">وضع الصيانة</span>
              <span className="text-sm text-amber-700">
                سيرى الزوار صفحة صيانة فقط
              </span>
            </div>
            <div className="relative">
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) =>
                  setSettings({ ...settings, maintenanceMode: e.target.checked })
                }
                className="sr-only"
              />
              <div
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.maintenanceMode ? "bg-amber-600" : "bg-[#0C0C0F]/20"
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white dark:bg-[#1A1A1A] rounded-full m-0.5 transition-transform ${
                    settings.maintenanceMode ? "translate-x-6" : ""
                  }`}
                />
              </div>
            </div>
          </label>
        </div>
      </div>
    </div>
  )
}
