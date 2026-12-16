"use client"

import { User, Mail, Phone, MapPin, Calendar, Activity, CheckCircle2, AlertCircle, Save } from "lucide-react"
import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import { updatePlayerProfile } from "../actions"

export default function ProfileTab() {
  const { data: session, update } = useSession()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "",
    age: "",
    physicalLevel: "",
  })

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/profile")
        if (response.ok) {
          const data = await response.json()
          setProfile({
            fullName: data.fullName || "",
            email: data.email || "",
            phone: data.phone || "",
            position: data.playerProfile?.position || "",
            age: data.playerProfile?.age?.toString() || "",
            physicalLevel: data.playerProfile?.physicalLevel || "",
          })
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err)
      }
    }

    fetchProfile()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({ ...prev, [name]: value }))
    
    if (error) setError("")
    if (success) setSuccess(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess(false)

    try {
      const result = await updatePlayerProfile({
        fullName: profile.fullName,
        phone: profile.phone || undefined,
        position: profile.position || undefined,
        age: profile.age ? parseInt(profile.age) : undefined,
      })

      if (result.success) {
        setSuccess(true)
        await update()
        
        setTimeout(() => setSuccess(false), 3000)
      }
    } catch (err: any) {
      setError(err.message || "حدث خطأ أثناء حفظ البيانات")
    } finally {
      setLoading(false)
    }
  }

  const physicalLevelBadge = () => {
    if (!profile.physicalLevel) return null;
    
    let colorClass = "bg-[#c9c5b2] text-[#0a0a0a]";
    if (profile.physicalLevel.includes("متوسط")) {
      colorClass = "bg-[#2d8a4e] text-white";
    } else if (profile.physicalLevel.includes("متقدم")) {
      colorClass = "bg-[#a5fe3d] text-[#0a0a0a]";
    }
    
    return (
      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium font-[Shubbak] ${colorClass}`}>
        {profile.physicalLevel}
      </span>
    );
  };

  return (
    <div className="space-y-4 md:space-y-6 w-full">
      {success && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-3 md:p-4 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" strokeWidth={2} />
          <span className="text-green-700 font-[Shubbak] text-sm md:text-base">تم حفظ التغييرات بنجاح</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 md:p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" strokeWidth={2} />
          <span className="text-red-700 font-[Shubbak] text-sm md:text-base">{error}</span>
        </div>
      )}

      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-4 md:p-6 shadow-sm w-full">
        <h3 className="text-lg md:text-xl font-bold text-[#0c0c0f] mb-4 md:mb-6 font-[Shubbak]">المعلومات الشخصية</h3>

        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
            <div>
              <label htmlFor="fullName" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <User className="w-4 h-4" strokeWidth={2} />
                الاسم الكامل *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={profile.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-colors font-[Shubbak]"
              />
            </div>

            <div>
              <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <Mail className="w-4 h-4" strokeWidth={2} />
                البريد الإلكتروني
              </label>
              <input
                id="email"
                name="email"
                type="email"
                disabled
                value={profile.email}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed font-[Shubbak]"
              />
              <p className="mt-1 text-xs text-[#6b7280] font-[Shubbak]">لا يمكن تعديل البريد الإلكتروني</p>
            </div>

            <div>
              <label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <Phone className="w-4 h-4" strokeWidth={2} />
                رقم الهاتف
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={profile.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-colors font-[Shubbak]"
                placeholder="05xxxxxxxx"
                dir="ltr"
              />
            </div>

            <div>
              <label htmlFor="position" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <MapPin className="w-4 h-4" strokeWidth={2} />
                مركز اللعب
              </label>
              <select
                id="position"
                name="position"
                value={profile.position}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-colors font-[Shubbak]"
              >
                <option value="">اختر المركز</option>
                <option value="حارس مرمى">حارس مرمى</option>
                <option value="مدافع">مدافع</option>
                <option value="وسط">وسط</option>
                <option value="مهاجم">مهاجم</option>
              </select>
            </div>

            <div>
              <label htmlFor="age" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <Calendar className="w-4 h-4" strokeWidth={2} />
                السن
              </label>
              <input
                id="age"
                name="age"
                type="number"
                min="5"
                max="100"
                value={profile.age}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-colors font-[Shubbak]"
              />
            </div>

            <div>
              <label htmlFor="physicalLevel" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <Activity className="w-4 h-4" strokeWidth={2} />
                المستوى البدني
              </label>
              <div className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl bg-gray-50 flex items-center justify-between">
                {profile.physicalLevel ? (
                  physicalLevelBadge()
                ) : (
                  <span className="text-gray-500 font-[Shubbak]">لم يتم التقييم بعد</span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#6b7280] font-[Shubbak]">يتم تحديثه من قبل المدرب</p>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-[#e5e7eb] w-full">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 px-4 md:px-6 py-3 bg-[#2d8a4e] text-white rounded-full hover:bg-[#246d3d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2d8a4e] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-[Shubbak] font-medium shadow-sm text-sm md:text-base w-full md:w-auto"
            >
              <Save className="w-4 h-4" strokeWidth={2} />
              {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
