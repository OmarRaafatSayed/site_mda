"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import Link from "next/link"
import { registerUser } from "./actions"
import {
  PlayerIcon,
  ParentIcon,
  UserIcon,
  MailIcon,
  LockIcon,
  PhoneIcon,
  EyeIcon,
  EyeOffIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  LoaderIcon,
  ArrowLeftIcon,
  FootballIcon,
} from "@/components/ui/icons"

type AccountType = "PLAYER" | "PARENT"

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState<1 | 2>(1)
  const [accountType, setAccountType] = useState<AccountType | null>(null)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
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
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] py-8 md:py-12 px-4" dir="rtl">
        <div className="max-w-5xl w-full space-y-6 md:space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2d8a4e] to-[#246d3d] rounded-2xl flex items-center justify-center shadow-lg">
                <FootballIcon className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-[#0c0c0f] font-[Shubbak] mb-2">
              إنشاء حساب جديد
            </h1>
            <p className="text-[#6b7280] font-[Shubbak] text-sm md:text-base">
              اختر نوع الحساب المناسب لك للبدء في رحلتك مع نادي مدى
            </p>
          </div>

          {/* Account Type Cards */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            {/* Player Card */}
            <button
              onClick={() => handleAccountTypeSelect("PLAYER")}
              className="group relative bg-white p-6 md:p-8 rounded-2xl border-2 border-[#e5e7eb] hover:border-[#2d8a4e] hover:shadow-lg transition-all duration-300 text-right overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2d8a4e]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="flex justify-between items-start mb-4">
                  <div className="w-14 h-14 bg-[#2d8a4e]/10 rounded-xl flex items-center justify-center group-hover:bg-[#2d8a4e] transition-colors duration-300">
                    <PlayerIcon className="w-7 h-7 text-[#2d8a4e] group-hover:text-white transition-colors duration-300" strokeWidth={2} />
                  </div>
                  <ArrowLeftIcon className="w-5 h-5 text-[#2d8a4e] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rotate-180" />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-[#0c0c0f] mb-2 font-[Shubbak]">
                  حساب لاعب
                </h3>
                <p className="text-[#6b7280] font-[Shubbak] text-sm md:text-base leading-relaxed mb-4">
                  سجّل كلاعب للوصول إلى برنامجك التدريبي ومتابعة اشتراكك وتطورك الرياضي
                </p>

                {/* Features */}
                <div className="space-y-2 text-sm text-[#6b7280] font-[Shubbak]">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2d8a4e]" />
                    <span>الوصول للبرنامج التدريبي الخاص</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2d8a4e]" />
                    <span>متابعة الاشتراكات والحصص</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2d8a4e]" />
                    <span>تتبع التقدم والإنجازات</span>
                  </div>
                </div>
              </div>
            </button>

            {/* Parent Card */}
            <button
              onClick={() => handleAccountTypeSelect("PARENT")}
              className="group relative bg-white p-6 md:p-8 rounded-2xl border-2 border-[#e5e7eb] hover:border-[#2d8a4e] hover:shadow-lg transition-all duration-300 text-right overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2d8a4e]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="flex justify-between items-start mb-4">
                  <div className="w-14 h-14 bg-[#2d8a4e]/10 rounded-xl flex items-center justify-center group-hover:bg-[#2d8a4e] transition-colors duration-300">
                    <ParentIcon className="w-7 h-7 text-[#2d8a4e] group-hover:text-white transition-colors duration-300" strokeWidth={2} />
                  </div>
                  <ArrowLeftIcon className="w-5 h-5 text-[#2d8a4e] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rotate-180" />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-[#0c0c0f] mb-2 font-[Shubbak]">
                  حساب ولي أمر
                </h3>
                <p className="text-[#6b7280] font-[Shubbak] text-sm md:text-base leading-relaxed mb-4">
                  سجّل كولي أمر لمتابعة تقدم أبنائك اللاعبين واشتراكاتهم ونشاطاتهم
                </p>

                {/* Features */}
                <div className="space-y-2 text-sm text-[#6b7280] font-[Shubbak]">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2d8a4e]" />
                    <span>متابعة جميع أبنائك اللاعبين</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2d8a4e]" />
                    <span>إدارة الاشتراكات والمدفوعات</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2d8a4e]" />
                    <span>تلقي التقارير والإشعارات</span>
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* Footer */}
          <div className="text-center pt-4">
            <p className="text-[#6b7280] font-[Shubbak] text-sm">
              لديك حساب بالفعل؟{" "}
              <Link
                href="/login"
                className="font-medium text-[#2d8a4e] hover:text-[#246d3d] transition-colors inline-flex items-center gap-1"
              >
                سجّل الدخول
                <ArrowLeftIcon className="w-3.5 h-3.5 rotate-180" />
              </Link>
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Step 2: Registration Form
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] py-8 md:py-12 px-4" dir="rtl">
      <div className="max-w-2xl w-full space-y-6">
        {/* Back Button */}
        <button
          onClick={() => setStep(1)}
          className="flex items-center gap-2 text-[#6b7280] hover:text-[#2d8a4e] transition-colors font-[Shubbak] text-sm"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          العودة لاختيار نوع الحساب
        </button>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-[#e5e7eb] shadow-sm p-6 md:p-8">
          {/* Header */}
          <div className="mb-6 md:mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#2d8a4e]/10 rounded-xl flex items-center justify-center">
                {accountType === "PLAYER" ? (
                  <PlayerIcon className="w-6 h-6 text-[#2d8a4e]" strokeWidth={2} />
                ) : (
                  <ParentIcon className="w-6 h-6 text-[#2d8a4e]" strokeWidth={2} />
                )}
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#0c0c0f] font-[Shubbak]">
                  {accountType === "PLAYER" ? "تسجيل لاعب" : "تسجيل ولي أمر"}
                </h2>
                <p className="text-[#6b7280] font-[Shubbak] text-sm">
                  املأ البيانات التالية لإنشاء حسابك
                </p>
              </div>
            </div>
          </div>

          {/* Error Alert */}
          {errors.general && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 mb-6">
              <AlertCircleIcon className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
              <span className="text-red-700 font-[Shubbak] text-sm">{errors.general}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <UserIcon className="w-4 h-4" strokeWidth={2} />
                الاسم الكامل *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-all font-[Shubbak] text-[#0c0c0f]"
                placeholder="أدخل اسمك الكامل"
              />
              {errors.fullName && (
                <p className="mt-1.5 text-sm text-red-600 font-[Shubbak] flex items-center gap-1">
                  <AlertCircleIcon className="w-3.5 h-3.5" strokeWidth={2} />
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <MailIcon className="w-4 h-4" strokeWidth={2} />
                البريد الإلكتروني *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-all font-[Shubbak] text-[#0c0c0f]"
                placeholder="example@email.com"
                dir="ltr"
              />
              {errors.email && (
                <p className="mt-1.5 text-sm text-red-600 font-[Shubbak] flex items-center gap-1">
                  <AlertCircleIcon className="w-3.5 h-3.5" strokeWidth={2} />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <PhoneIcon className="w-4 h-4" strokeWidth={2} />
                رقم الهاتف
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-all font-[Shubbak] text-[#0c0c0f]"
                placeholder="05xxxxxxxx"
                dir="ltr"
              />
            </div>

            {/* Player-specific fields */}
            {accountType === "PLAYER" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="position" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                    <FootballIcon className="w-4 h-4" strokeWidth={2} />
                    مركز اللعب
                  </label>
                  <select
                    id="position"
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-all font-[Shubbak] text-[#0c0c0f]"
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
                    <UserIcon className="w-4 h-4" strokeWidth={2} />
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
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-all font-[Shubbak] text-[#0c0c0f]"
                    placeholder="أدخل سنك"
                  />
                  {errors.age && (
                    <p className="mt-1.5 text-sm text-red-600 font-[Shubbak] flex items-center gap-1">
                      <AlertCircleIcon className="w-3.5 h-3.5" strokeWidth={2} />
                      {errors.age}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Password */}
            <div>
              <label htmlFor="password" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <LockIcon className="w-4 h-4" strokeWidth={2} />
                كلمة المرور *
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-all font-[Shubbak] text-[#0c0c0f] pr-11"
                  placeholder="8 أحرف على الأقل، حرف كبير ورقم"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-[#2d8a4e] transition-colors"
                >
                  {showPassword ? (
                    <EyeOffIcon className="w-5 h-5" strokeWidth={2} />
                  ) : (
                    <EyeIcon className="w-5 h-5" strokeWidth={2} />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-sm text-red-600 font-[Shubbak] flex items-center gap-1">
                  <AlertCircleIcon className="w-3.5 h-3.5" strokeWidth={2} />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <LockIcon className="w-4 h-4" strokeWidth={2} />
                تأكيد كلمة المرور *
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-all font-[Shubbak] text-[#0c0c0f] pr-11"
                  placeholder="أعد إدخال كلمة المرور"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-[#2d8a4e] transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOffIcon className="w-5 h-5" strokeWidth={2} />
                  ) : (
                    <EyeIcon className="w-5 h-5" strokeWidth={2} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1.5 text-sm text-red-600 font-[Shubbak] flex items-center gap-1">
                  <AlertCircleIcon className="w-3.5 h-3.5" strokeWidth={2} />
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start gap-3 p-4 bg-[#F5F5F5] rounded-xl">
              <input
                id="acceptTerms"
                name="acceptTerms"
                type="checkbox"
                checked={formData.acceptTerms}
                onChange={handleInputChange}
                className="w-5 h-5 text-[#2d8a4e] focus:ring-[#2d8a4e] border-[#e5e7eb] rounded mt-0.5 cursor-pointer"
              />
              <label htmlFor="acceptTerms" className="text-sm text-[#6b7280] font-[Shubbak] cursor-pointer">
                أوافق على{" "}
                <Link href="/terms" className="text-[#2d8a4e] hover:text-[#246d3d] font-medium transition-colors">
                  الشروط والأحكام
                </Link>
                {" "}وسياسة الخصوصية الخاصة بنادي مدى لكرة القدم
              </label>
            </div>
            {errors.acceptTerms && (
              <p className="text-sm text-red-600 font-[Shubbak] flex items-center gap-1">
                <AlertCircleIcon className="w-3.5 h-3.5" strokeWidth={2} />
                {errors.acceptTerms}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-[#2d8a4e] text-white rounded-full hover:bg-[#246d3d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2d8a4e] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-[Shubbak] font-medium shadow-sm"
            >
              {loading ? (
                <>
                  <LoaderIcon className="w-5 h-5" strokeWidth={2} />
                  جاري التسجيل...
                </>
              ) : (
                <>
                  <CheckCircleIcon className="w-5 h-5" strokeWidth={2} />
                  إنشاء الحساب
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-[#6b7280] font-[Shubbak] text-sm">
            لديك حساب بالفعل؟{" "}
            <Link
              href="/login"
              className="font-medium text-[#2d8a4e] hover:text-[#246d3d] transition-colors inline-flex items-center gap-1"
            >
              سجّل الدخول
              <ArrowLeftIcon className="w-3.5 h-3.5 rotate-180" />
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
