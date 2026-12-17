"use client"

import { useState, useEffect } from "react"
import { Save, Eye, EyeOff, CheckCircle, XCircle, Zap } from "lucide-react"
import { toast } from "sonner"

interface PaymentGateway {
  id: string
  name: string
  label: string
  enabled: boolean
  isTestMode: boolean
  apiKey: string | null
  secretKey: string | null
  merchantId: string | null
  logoUrl: string | null
}

export function GatewaysTab() {
  const [gateways, setGateways] = useState<PaymentGateway[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState<string | null>(null)
  const [testing, setTesting] = useState<string | null>(null)
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({})

  useEffect(() => {
    fetchGateways()
  }, [])

  const fetchGateways = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/gateways")
      if (res.ok) {
        const data = await res.json()
        setGateways(data)
      } else {
        toast.error("فشل تحميل البوابات")
      }
    } catch (error) {
      console.error("Failed to fetch gateways:", error)
      toast.error("حدث خطأ أثناء التحميل")
    } finally {
      setLoading(false)
    }
  }

  const updateGateway = async (gateway: PaymentGateway) => {
    setSaving(gateway.id)
    try {
      const res = await fetch(`/api/admin/gateways/${gateway.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(gateway),
      })

      if (res.ok) {
        toast.success("تم حفظ الإعدادات")
        fetchGateways()
      } else {
        toast.error("فشل حفظ الإعدادات")
      }
    } catch (error) {
      console.error("Failed to update gateway:", error)
      toast.error("حدث خطأ أثناء الحفظ")
    } finally {
      setSaving(null)
    }
  }

  const testConnection = async (gatewayId: string) => {
    setTesting(gatewayId)
    try {
      const res = await fetch(`/api/admin/gateways/${gatewayId}/test`, {
        method: "POST",
      })

      if (res.ok) {
        toast.success("الاتصال ناجح")
      } else {
        const error = await res.json()
        toast.error(error.message || "فشل الاتصال")
      }
    } catch (error) {
      console.error("Failed to test connection:", error)
      toast.error("حدث خطأ أثناء الاختبار")
    } finally {
      setTesting(null)
    }
  }

  const toggleField = (gatewayId: string, field: keyof PaymentGateway) => {
    setGateways((prev) =>
      prev.map((g) =>
        g.id === gatewayId ? { ...g, [field]: !g[field] } : g
      )
    )
  }

  const updateField = (gatewayId: string, field: keyof PaymentGateway, value: any) => {
    setGateways((prev) =>
      prev.map((g) =>
        g.id === gatewayId ? { ...g, [field]: value } : g
      )
    )
  }

  const toggleKeyVisibility = (gatewayId: string) => {
    setShowKeys((prev) => ({ ...prev, [gatewayId]: !prev[gatewayId] }))
  }

  const maskKey = (key: string | null) => {
    if (!key) return ""
    if (key.length <= 8) return "****"
    return "****" + key.slice(-4)
  }

  const getGatewayIcon = (name: string) => {
    // You can customize icons per gateway
    return <Zap className="w-6 h-6" />
  }

  if (loading) {
    return <div className="text-center py-12 text-[#0C0C0F] dark:text-white/60">جاري التحميل...</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white">بوابات الدفع</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          إدارة وتفعيل بوابات الدفع الإلكتروني
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {gateways.map((gateway) => (
          <div
            key={gateway.id}
            className={`bg-white dark:bg-[#1A1A1A] rounded-lg p-6 border-2 transition-colors ${
              gateway.enabled
                ? "border-[#2d8a4e]"
                : "border-[#E5E7EB] dark:border-[#2A2A2A]"
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                {gateway.logoUrl ? (
                  <img
                    src={gateway.logoUrl}
                    alt={gateway.label}
                    className="w-12 h-12 object-contain"
                  />
                ) : (
                  <div className="w-12 h-12 bg-[#F5F5F5] rounded-lg flex items-center justify-center text-[#0C0C0F] dark:text-white/40">
                    {getGatewayIcon(gateway.name)}
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-[#0C0C0F] dark:text-white">{gateway.label}</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{gateway.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {gateway.enabled ? (
                  <CheckCircle className="w-5 h-5 text-[#2d8a4e]" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#0C0C0F] dark:text-white/20" />
                )}
              </div>
            </div>

            {/* Enable Toggle */}
            <label className="flex items-center justify-between p-3 bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg cursor-pointer mb-4">
              <span className="text-sm font-bold text-[#0C0C0F] dark:text-white">تفعيل البوابة</span>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={gateway.enabled}
                  onChange={() => toggleField(gateway.id, "enabled")}
                  className="sr-only"
                />
                <div
                  className={`w-12 h-6 rounded-full transition-colors ${
                    gateway.enabled ? "bg-[#2d8a4e]" : "bg-[#0C0C0F]/20"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white dark:bg-[#1A1A1A] rounded-full m-0.5 transition-transform ${
                      gateway.enabled ? "translate-x-6" : ""
                    }`}
                  />
                </div>
              </div>
            </label>

            {/* Test Mode Toggle */}
            <label className="flex items-center justify-between p-3 bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-lg cursor-pointer mb-4">
              <span className="text-sm font-bold text-[#0C0C0F] dark:text-white">وضع الاختبار</span>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={gateway.isTestMode}
                  onChange={() => toggleField(gateway.id, "isTestMode")}
                  className="sr-only"
                />
                <div
                  className={`w-12 h-6 rounded-full transition-colors ${
                    gateway.isTestMode ? "bg-amber-500" : "bg-[#0C0C0F]/20"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white dark:bg-[#1A1A1A] rounded-full m-0.5 transition-transform ${
                      gateway.isTestMode ? "translate-x-6" : ""
                    }`}
                  />
                </div>
              </div>
            </label>

            {/* Credentials */}
            {gateway.enabled && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#0C0C0F] mb-1">
                    API Key
                  </label>
                  <div className="relative">
                    <input
                      type={showKeys[gateway.id] ? "text" : "password"}
                      value={gateway.apiKey || ""}
                      onChange={(e) =>
                        updateField(gateway.id, "apiKey", e.target.value)
                      }
                      className="w-full px-3 py-2 pr-10 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg text-sm focus:outline-none focus:border-[#2d8a4e]"
                      placeholder="أدخل API Key"
                    />
                    <button
                      type="button"
                      onClick={() => toggleKeyVisibility(gateway.id)}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-1 hover:bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded"
                    >
                      {showKeys[gateway.id] ? (
                        <EyeOff className="w-4 h-4 text-[#0C0C0F] dark:text-white/40" />
                      ) : (
                        <Eye className="w-4 h-4 text-[#0C0C0F] dark:text-white/40" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0C0C0F] mb-1">
                    Secret Key
                  </label>
                  <input
                    type={showKeys[gateway.id] ? "text" : "password"}
                    value={gateway.secretKey || ""}
                    onChange={(e) =>
                      updateField(gateway.id, "secretKey", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg text-sm focus:outline-none focus:border-[#2d8a4e]"
                    placeholder="أدخل Secret Key"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0C0C0F] mb-1">
                    Merchant ID
                  </label>
                  <input
                    type="text"
                    value={gateway.merchantId || ""}
                    onChange={(e) =>
                      updateField(gateway.id, "merchantId", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg text-sm focus:outline-none focus:border-[#2d8a4e]"
                    placeholder="أدخل Merchant ID"
                  />
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 mt-6 pt-6 border-t border-[#E5E7EB] dark:border-[#2A2A2A]">
              {gateway.enabled && (
                <button
                  onClick={() => testConnection(gateway.id)}
                  disabled={testing === gateway.id}
                  className="flex-1 px-4 py-2 bg-[#F5F5F5] text-[#0C0C0F] dark:text-white rounded-lg font-bold hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] transition-colors disabled:opacity-50"
                >
                  {testing === gateway.id ? "جاري الاختبار..." : "اختبار الاتصال"}
                </button>
              )}
              <button
                onClick={() => updateGateway(gateway)}
                disabled={saving === gateway.id}
                className="flex-1 px-4 py-2 bg-[#2d8a4e] text-white rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {saving === gateway.id ? "جاري الحفظ..." : "حفظ"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
