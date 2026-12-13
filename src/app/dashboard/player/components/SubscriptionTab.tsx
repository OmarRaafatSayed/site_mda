"use client"

import { useState, useEffect } from "react"
import { CalendarDays, CalendarCheck, AlertTriangle, CheckCircle2, Clock } from "lucide-react"

interface SubscriptionData {
  subscriptionEnd: string | null
  daysRemaining: number | null
  isExpired: boolean
  sessionsRemaining: number | null
}

export default function SubscriptionTab() {
  const [loading, setLoading] = useState(true)
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null)

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const response = await fetch("/api/subscription")
        if (response.ok) {
          const data = await response.json()
          setSubscription(data)
        }
      } catch (err) {
        console.error("Failed to fetch subscription:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchSubscription()
  }, [])

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-32 bg-gray-200 rounded-xl animate-pulse" />
        <div className="h-24 bg-gray-200 rounded-xl animate-pulse" />
        <div className="h-24 bg-gray-200 rounded-xl animate-pulse" />
      </div>
    )
  }

  if (!subscription || !subscription.subscriptionEnd) {
    return (
      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-12 shadow-sm">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-[#f0fdf4] flex items-center justify-center mb-4">
            <CalendarDays className="w-10 h-10 text-[#6b7280]" strokeWidth={2} />
          </div>
          <h3 className="text-xl font-bold text-[#0c0c0f] mb-2 font-[Shubbak]">لا يوجد اشتراك نشط</h3>
          <p className="text-[#6b7280] max-w-md font-[Shubbak]">يرجى التواصل مع الإدارة لتفعيل اشتراكك</p>
        </div>
      </div>
    )
  }

  const endDate = new Date(subscription.subscriptionEnd)
  const progressPercent = subscription.daysRemaining && subscription.daysRemaining > 0
    ? Math.min(100, (subscription.daysRemaining / 30) * 100)
    : 0

  return (
    <div className="space-y-6">
      {subscription.isExpired ? (
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-600" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-red-700 mb-2 font-[Shubbak]">اشتراكك منتهي</h3>
              <p className="text-red-600 mb-1 font-[Shubbak]">يرجى تجديد الاشتراك للاستمرار في التدريبات</p>
              <p className="text-sm text-red-500 font-[Shubbak]">
                انتهى في: {endDate.toLocaleDateString("ar-SA")}
              </p>
            </div>
          </div>
        </div>
      ) : subscription.daysRemaining !== null && subscription.daysRemaining < 7 ? (
        <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 text-orange-600" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-orange-700 mb-2 font-[Shubbak]">اشتراكك على وشك الانتهاء!</h3>
              <p className="text-orange-600 mb-1 font-[Shubbak]">
                متبقي {subscription.daysRemaining} {subscription.daysRemaining === 1 ? "يوم" : "أيام"} فقط
              </p>
              <p className="text-sm text-orange-500 font-[Shubbak]">
                ينتهي في: {endDate.toLocaleDateString("ar-SA")}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-6 h-6 text-green-600" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-green-700 mb-2 font-[Shubbak]">اشتراكك نشط</h3>
              <p className="text-green-600 mb-1 font-[Shubbak]">
                متبقي {subscription.daysRemaining} يوم
              </p>
              <p className="text-sm text-green-500 font-[Shubbak]">
                ينتهي في: {endDate.toLocaleDateString("ar-SA")}
              </p>
            </div>
          </div>
        </div>
      )}

      {!subscription.isExpired && subscription.daysRemaining !== null && (
        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-3 font-[Shubbak]">
            <span className="text-sm font-medium text-[#6b7280]">مدة الاشتراك</span>
            <span className="text-sm font-bold text-[#0c0c0f]">
              {subscription.daysRemaining} / 30 يوم
            </span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                progressPercent < 10 ? "bg-red-500" : progressPercent < 30 ? "bg-orange-500" : "bg-[#2d8a4e]"
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
              <CalendarDays className="w-6 h-6 text-blue-600" strokeWidth={2} />
            </div>
            <div>
              <p className="text-sm text-[#6b7280] mb-1 font-[Shubbak]">تاريخ الانتهاء</p>
              <p className="text-xl font-bold text-[#0c0c0f] font-[Shubbak]">{endDate.toLocaleDateString("ar-SA")}</p>
            </div>
          </div>
        </div>

        {subscription.sessionsRemaining !== null && (
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                <CalendarCheck className="w-6 h-6 text-purple-600" strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm text-[#6b7280] mb-1 font-[Shubbak]">الحصص المتبقية</p>
                <p className="text-xl font-bold text-[#0c0c0f] font-[Shubbak]">{subscription.sessionsRemaining} حصة</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {(subscription.isExpired || (subscription.daysRemaining && subscription.daysRemaining < 7)) && (
        <div className="bg-[#f7f7f7] border border-[#e5e7eb] rounded-2xl p-6 text-center">
          <h4 className="text-lg font-bold text-[#0c0c0f] mb-2 font-[Shubbak]">هل تريد تجديد اشتراكك؟</h4>
          <p className="text-sm text-[#6b7280] mb-4 font-[Shubbak]">تواصل مع الإدارة لتجديد الاشتراك والاستمرار في التدريبات</p>
          <a
            href="https://wa.me/201234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2d8a4e] text-white rounded-full hover:bg-[#246d3d] transition-all duration-200 font-[Shubbak] font-medium shadow-sm"
          >
            تواصل عبر واتساب
          </a>
        </div>
      )}
    </div>
  )
}
