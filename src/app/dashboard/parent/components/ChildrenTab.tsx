"use client"

import { useState, useEffect } from "react"
import { Baby, MapPin, Calendar, Activity, CalendarCheck, Eye, X, Phone } from "lucide-react"

interface Child {
  id: string
  userId: string
  position: string | null
  age: number | null
  physicalLevel: string | null
  subscriptionEnd: string | null
  user: {
    fullName: string
    email: string
  }
}

export default function ChildrenTab() {
  const [loading, setLoading] = useState(true)
  const [children, setChildren] = useState<Child[]>([])
  const [selectedChild, setSelectedChild] = useState<Child | null>(null)

  useEffect(() => {
    const fetchChildren = async () => {
      try {
        const response = await fetch("/api/parent/children")
        if (response.ok) {
          const data = await response.json()
          setChildren(data.children || [])
        }
      } catch (err) {
        console.error("Failed to fetch children:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchChildren()
  }, [])

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-48 bg-gray-200 rounded-2xl animate-pulse" />
        <div className="h-48 bg-gray-200 rounded-2xl animate-pulse" />
      </div>
    )
  }

  if (children.length === 0) {
    return (
      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-12 shadow-sm">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-[#f0fdf4] flex items-center justify-center mb-4">
            <Baby className="w-10 h-10 text-[#6b7280]" strokeWidth={2} />
          </div>
          <h3 className="text-xl font-bold text-[#0c0c0f] mb-2 font-[Shubbak]">
            لم يتم ربط أي لاعب بحسابك بعد
          </h3>
          <p className="text-[#6b7280] mb-6 font-[Shubbak]">تواصل مع الإدارة لربط حسابات أبنائك اللاعبين</p>
          <a
            href="tel:+2012135941"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2d8a4e] text-white rounded-full hover:bg-[#246d3d] transition-colors font-[Shubbak] font-medium shadow-sm"
          >
            <Phone className="w-4 h-4" strokeWidth={2} />
            اتصل بالإدارة
          </a>
        </div>
      </div>
    )
  }

  const getDaysRemaining = (subscriptionEnd: string | null) => {
    if (!subscriptionEnd) return null
    
    const now = new Date()
    const endDate = new Date(subscriptionEnd)
    const diffTime = endDate.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    return diffDays > 0 ? diffDays : 0
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {children.map((child) => {
          const daysRemaining = getDaysRemaining(child.subscriptionEnd)
          const isExpired = child.subscriptionEnd && daysRemaining === 0

          return (
            <div
              key={child.id}
              className="bg-white border-2 border-[#e5e7eb] rounded-2xl p-6 hover:border-[#2d8a4e] transition-all duration-200 shadow-sm"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2d8a4e] to-[#246d3d] rounded-full flex items-center justify-center text-white text-lg font-bold font-[Shubbak]">
                    {getInitials(child.user.fullName)}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0c0c0f] font-[Shubbak]">{child.user.fullName}</h3>
                    <p className="text-sm text-[#6b7280] font-[Shubbak]" dir="ltr">{child.user.email}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6b7280] flex items-center gap-2 font-[Shubbak]">
                    <MapPin className="w-4 h-4" strokeWidth={2} />
                    المركز:
                  </span>
                  <span className="font-medium text-[#0c0c0f] font-[Shubbak]">
                    {child.position || "غير محدد"}
                  </span>
                </div>

                {child.age && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#6b7280] flex items-center gap-2 font-[Shubbak]">
                      <Calendar className="w-4 h-4" strokeWidth={2} />
                      السن:
                    </span>
                    <span className="font-medium text-[#0c0c0f] font-[Shubbak]">{child.age} سنة</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6b7280] flex items-center gap-2 font-[Shubbak]">
                    <Activity className="w-4 h-4" strokeWidth={2} />
                    المستوى البدني:
                  </span>
                  <span className="font-medium text-[#0c0c0f] font-[Shubbak]">
                    {child.physicalLevel || "غير مقيم"}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#e5e7eb]">
                  {child.subscriptionEnd ? (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#6b7280] flex items-center gap-2 font-[Shubbak]">
                        <CalendarCheck className="w-4 h-4" strokeWidth={2} />
                        الاشتراك:
                      </span>
                      <span
                        className={`font-medium font-[Shubbak] ${
                          isExpired
                            ? "text-red-600"
                            : daysRemaining && daysRemaining < 7
                            ? "text-orange-600"
                            : "text-green-600"
                        }`}
                      >
                        {isExpired
                          ? "منتهي"
                          : daysRemaining
                          ? `${daysRemaining} يوم متبقي`
                          : "نشط"}
                      </span>
                    </div>
                  ) : (
                    <p className="text-sm text-[#6b7280] font-[Shubbak]">لا يوجد اشتراك</p>
                  )}
                </div>
              </div>

              <button
                onClick={() => setSelectedChild(child)}
                className="mt-4 w-full px-4 py-2 bg-[#2d8a4e] text-white rounded-full hover:bg-[#246d3d] transition-colors text-sm font-[Shubbak] font-medium flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" strokeWidth={2} />
                عرض التفاصيل
              </button>
            </div>
          )
        })}
      </div>

      {selectedChild && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setSelectedChild(null)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="bg-white rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              dir="rtl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-[#0c0c0f] font-[Shubbak]">
                  {selectedChild.user.fullName}
                </h3>
                <button
                  onClick={() => setSelectedChild(null)}
                  className="text-[#6b7280] hover:text-[#0c0c0f] transition-colors"
                  aria-label="إغلاق"
                >
                  <X className="w-6 h-6" strokeWidth={2} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-medium text-[#0c0c0f] mb-3 font-[Shubbak]">المعلومات الشخصية</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#6b7280] font-[Shubbak]">البريد الإلكتروني:</span>
                      <span className="font-medium font-[Shubbak]" dir="ltr">{selectedChild.user.email}</span>
                    </div>
                    {selectedChild.age && (
                      <div className="flex justify-between">
                        <span className="text-[#6b7280] font-[Shubbak]">السن:</span>
                        <span className="font-medium font-[Shubbak]">{selectedChild.age} سنة</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-[#6b7280] font-[Shubbak]">مركز اللعب:</span>
                      <span className="font-medium font-[Shubbak]">{selectedChild.position || "غير محدد"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6b7280] font-[Shubbak]">المستوى البدني:</span>
                      <span className="font-medium font-[Shubbak]">
                        {selectedChild.physicalLevel || "غير مقيم"}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedChild.subscriptionEnd && (
                  <div className="bg-green-50 rounded-xl p-4">
                    <h4 className="font-medium text-[#0c0c0f] mb-3 font-[Shubbak]">الاشتراك</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#6b7280] font-[Shubbak]">تاريخ الانتهاء:</span>
                        <span className="font-medium font-[Shubbak]">
                          {new Date(selectedChild.subscriptionEnd).toLocaleDateString("ar-SA")}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6b7280] font-[Shubbak]">الحالة:</span>
                        <span
                          className={`font-medium font-[Shubbak] ${
                            getDaysRemaining(selectedChild.subscriptionEnd) === 0
                              ? "text-red-600"
                              : "text-green-600"
                          }`}
                        >
                          {getDaysRemaining(selectedChild.subscriptionEnd) === 0
                            ? "منتهي"
                            : "نشط"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => setSelectedChild(null)}
                className="mt-6 w-full px-4 py-3 bg-gray-200 text-[#0c0c0f] rounded-xl hover:bg-gray-300 transition-colors font-[Shubbak] font-medium"
              >
                إغلاق
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
