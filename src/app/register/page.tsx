"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import Link from "next/link"
import { registerUser } from "./actions"

type AccountType = "PLAYER" | "PARENT"

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState<1 | 2>(1)
  const [accountType, setAccountType] = useState<AccountType | null>(null)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
    position: "",
    age: "",
    acceptTerms: false,
  })

  const handleAccountTypeSelect = (type: AccountType) => {
    setAccountType(type)
    setStep(2)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked
      setFormData((prev) => ({ ...prev, [name]: checked }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
    
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email) {
      newErrors.email = "البريد الإلكتروني مطلوب"
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "البريد الإلكتروني غير صحيح"
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "كلمة المرور مطلوبة"
    } else if (formData.password.length < 8) {
      newErrors.password = "كلمة المرور يجب أن تكون 8 أحرف على الأقل"
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = "كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل"
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = "كلمة المرور يجب أن تحتوي على رقم واحد على الأقل"
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "تأكيد كلمة المرور مطلوب"
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "كلمة المرور غير متطابقة"
    }

    // Full name validation
    if (!formData.fullName) {
      newErrors.fullName = "الاسم الكامل مطلوب"
    } else if (formData.fullName.length < 2) {
      newErrors.fullName = "الاسم يجب أن يكون حرفين على الأقل"
    }

    // Terms acceptance
    if (!formData.acceptTerms) {
      newErrors.acceptTerms = "يجب الموافقة على الشروط والأحكام"
    }

    // Age validation for players
    if (accountType === "PLAYER" && formData.age) {
      const age = parseInt(formData.age)
      if (isNaN(age) || age < 5 || age > 100) {
        newErrors.age = "السن يجب أن يكون بين 5 و 100"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    if (!accountType) {
      return
    }

    setLoading(true)
    setErrors({})

    try {
      const result = await registerUser({
        email: formData.email,
        password: formData.password,
        fullName: formData.fullName,
        phone: formData.phone || undefined,
        accountType,
        position: accountType === "PLAYER" ? formData.position || undefined : undefined,
        age: accountType === "PLAYER" && formData.age ? parseInt(formData.age) : undefined,
      })

      if (result.success) {
        // Auto-login after registration
        const signInResult = await signIn("credentials", {
          email: formData.email,
          password: formData.password,
          redirect: false,
        })

        if (signInResult?.ok) {
          // Redirect based on account type
          const redirectUrl = accountType === "PLAYER" ? "/dashboard/player" : "/dashboard/parent"
          router.push(redirectUrl)
        } else {
          router.push("/login")
        }
      }
    } catch (error: any) {
      if (error.message === "البريد الإلكتروني مسجل مسبقاً") {
        setErrors({ email: error.message })
      } else {
        setErrors({ general: "حدث خطأ، يرجى المحاولة لاحقاً" })
      }
    } finally {
      setLoading(false)
    }
  }

  // Step 1: Account Type Selection
  if (step === 1) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
        <div className="max-w-4xl w-full space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">إنشاء حساب جديد</h2>
            <p className="mt-2 text-sm text-gray-600">اختر نوع الحساب المناسب لك</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {/* Player Card */}
            <button
              onClick={() => handleAccountTypeSelect("PLAYER")}
              className="relative bg-white p-8 rounded-xl shadow-sm border-2 border-gray-200 hover:border-[#2d8a4e] hover:shadow-md transition-all duration-200 text-right group"
            >
              <div className="absolute top-4 left-4 text-5xl">🎮</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">لاعب</h3>
              <p className="text-gray-600 mb-4">
                سجّل كلاعب للوصول إلى برنامجك التدريبي ومتابعة اشتراكك
              </p>
              <div className="text-[#2d8a4e] font-medium group-hover:underline">
                اختيار ←
              </div>
            </button>

            {/* Parent Card */}
            <button
              onClick={() => handleAccountTypeSelect("PARENT")}
              className="relative bg-white p-8 rounded-xl shadow-sm border-2 border-gray-200 hover:border-[#2d8a4e] hover:shadow-md transition-all duration-200 text-right group"
            >
              <div className="absolute top-4 left-4 text-5xl">👨‍👦</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">ولي أمر</h3>
              <p className="text-gray-600 mb-4">
                سجّل كولي أمر لمتابعة تقدم أبنائك اللاعبين واشتراكاتهم
              </p>
              <div className="text-[#2d8a4e] font-medium group-hover:underline">
                اختيار ←
              </div>
            </button>
          </div>

          <div className="text-center pt-4">
            <p className="text-sm text-gray-600">
              لديك حساب بالفعل؟{" "}
              <Link href="/login" className="font-medium text-[#2d8a4e] hover:underline">
                سجّل الدخول
              </Link>
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Step 2: Registration Form
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-md w-full space-y-8">
        <div>
          <button
            onClick={() => setStep(1)}
            className="text-sm text-gray-600 hover:text-gray-900 mb-4 flex items-center gap-2"
          >
            → العودة لاختيار نوع الحساب
          </button>
          <h2 className="text-3xl font-bold text-gray-900">
            {accountType === "PLAYER" ? "تسجيل لاعب" : "تسجيل ولي أمر"}
          </h2>
          <p className="mt-2 text-sm text-gray-600">املأ البيانات التالية لإنشاء حسابك</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {errors.general && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
              {errors.general}
            </div>
          )}

          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                الاسم الكامل *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent"
                placeholder="أدخل اسمك الكامل"
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                البريد الإلكتروني *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent"
                placeholder="example@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                رقم الهاتف
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent"
                placeholder="05xxxxxxxx"
              />
            </div>

            {/* Player-specific fields */}
            {accountType === "PLAYER" && (
              <>
                <div>
                  <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-1">
                    مركز اللعب
                  </label>
                  <select
                    id="position"
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent"
                  >
                    <option value="">اختر المركز</option>
                    <option value="حارس مرمى">حارس مرمى</option>
                    <option value="مدافع">مدافع</option>
                    <option value="وسط">وسط</option>
                    <option value="مهاجم">مهاجم</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                    السن
                  </label>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    min="5"
                    max="100"
                    value={formData.age}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent"
                    placeholder="أدخل سنك"
                  />
                  {errors.age && (
                    <p className="mt-1 text-sm text-red-600">{errors.age}</p>
                  )}
                </div>
              </>
            )}

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                كلمة المرور *
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent"
                placeholder="8 أحرف على الأقل، حرف كبير ورقم"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                تأكيد كلمة المرور *
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent"
                placeholder="أعد إدخال كلمة المرور"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start">
              <input
                id="acceptTerms"
                name="acceptTerms"
                type="checkbox"
                checked={formData.acceptTerms}
                onChange={handleInputChange}
                className="h-4 w-4 text-[#2d8a4e] focus:ring-[#2d8a4e] border-gray-300 rounded mt-1"
              />
              <label htmlFor="acceptTerms" className="mr-3 text-sm text-gray-700">
                أوافق على{" "}
                <Link href="/terms" className="text-[#2d8a4e] hover:underline">
                  الشروط والأحكام
                </Link>
              </label>
            </div>
            {errors.acceptTerms && (
              <p className="text-sm text-red-600">{errors.acceptTerms}</p>
            )}
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#2d8a4e] hover:bg-[#246d3d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2d8a4e] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "جاري التسجيل..." : "إنشاء الحساب"}
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              لديك حساب بالفعل؟{" "}
              <Link href="/login" className="font-medium text-[#2d8a4e] hover:underline">
                سجّل الدخول
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
