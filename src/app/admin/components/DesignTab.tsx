"use client"

import { useState, useEffect } from "react"
import { Save, Upload } from "lucide-react"

interface Settings {
  primaryColor: string
  secondaryColor: string
  accentColor: string
  fontFamily: string
}

export function DesignTab() {
  const [settings, setSettings] = useState<Settings>({
    primaryColor: "#2d8a4e",
    secondaryColor: "#a5fe3d",
    accentColor: "#c9c5b2",
    fontFamily: "Shubbak",
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/admin/settings?category=colors")
      if (res.ok) {
        const data = await res.json()
        if (data.length > 0) {
          const settingsMap: any = {}
          data.forEach((item: any) => {
            settingsMap[item.key] = item.value
          })
          setSettings(prev => ({ ...prev, ...settingsMap }))
        }
      }
    } catch (error) {
      console.error("Failed to fetch settings:", error)
    }
  }

  const saveSettings = async () => {
    setSaving(true)
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          settings: [
            { key: "primaryColor", value: settings.primaryColor, category: "colors", label: "اللون الأساسي" },
            { key: "secondaryColor", value: settings.secondaryColor, category: "colors", label: "اللون الثانوي" },
            { key: "accentColor", value: settings.accentColor, category: "colors", label: "اللون المميز" },
            { key: "fontFamily", value: settings.fontFamily, category: "typography", label: "الخط" },
          ],
        }),
      })
      if (res.ok) {
        alert("تم حفظ الإعدادات بنجاح")
      }
    } catch (error) {
      console.error("Failed to save settings:", error)
      alert("فشل حفظ الإعدادات")
    } finally {
      setSaving(false)
    }
  }

  const fonts = ["Shubbak", "Cairo", "Tajawal", "Almarai", "IBM Plex Sans Arabic"]

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#0C0C0F]">إعدادات التصميم</h2>
        <button
          onClick={saveSettings}
          disabled={saving}
          className="bg-[#2d8a4e] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          <Save className="w-5 h-5" />
          {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
        </button>
      </div>

      <div className="space-y-6">
        <div className="bg-[#F5F5F5] rounded-xl p-6">
          <h3 className="font-bold text-[#0C0C0F] mb-4">الألوان</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                  className="w-16 h-12 rounded-lg cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.primaryColor}
                  onChange={(e) =>
                    setSettings({ ...settings, primaryColor: e.target.value })
                  }
                  className="flex-1 px-4 py-2 rounded-lg border-2 border-[#0C0C0F]/10"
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
                  value={settings.secondaryColor}
                  onChange={(e) =>
                    setSettings({ ...settings, secondaryColor: e.target.value })
                  }
                  className="w-16 h-12 rounded-lg cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.secondaryColor}
                  onChange={(e) =>
                    setSettings({ ...settings, secondaryColor: e.target.value })
                  }
                  className="flex-1 px-4 py-2 rounded-lg border-2 border-[#0C0C0F]/10"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                اللون المميز
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={settings.accentColor}
                  onChange={(e) =>
                    setSettings({ ...settings, accentColor: e.target.value })
                  }
                  className="w-16 h-12 rounded-lg cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.accentColor}
                  onChange={(e) =>
                    setSettings({ ...settings, accentColor: e.target.value })
                  }
                  className="flex-1 px-4 py-2 rounded-lg border-2 border-[#0C0C0F]/10"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#F5F5F5] rounded-xl p-6">
          <h3 className="font-bold text-[#0C0C0F] mb-4">الخطوط</h3>
          <select
            value={settings.fontFamily}
            onChange={(e) => setSettings({ ...settings, fontFamily: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border-2 border-[#0C0C0F]/10 font-bold"
          >
            {fonts.map((font) => (
              <option key={font} value={font}>
                {font}
              </option>
            ))}
          </select>
          <p className="mt-2 text-sm text-[#0C0C0F]/60">
            معاينة الخط المختار: <span style={{ fontFamily: settings.fontFamily }}>مهاب الدسوقي لكرة القدم</span>
          </p>
        </div>

        <div className="bg-[#F5F5F5] rounded-xl p-6">
          <h3 className="font-bold text-[#0C0C0F] mb-4">الشعار</h3>
          <div className="flex items-center gap-4">
            <button className="bg-[#2d8a4e] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2">
              <Upload className="w-5 h-5" />
              رفع شعار جديد
            </button>
            <span className="text-sm text-[#0C0C0F]/60">PNG, SVG, JPG (حتى 2MB)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
