"use client"

import { Suspense } from "react"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import {
  MailIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  LoaderIcon,
  ArrowLeftIcon,
  AlertCircleIcon,
  FootballIcon,
} from "@/components/ui/icons"

function LoginPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl") || "/"

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    
    // Clear error when user types
    if (error) {
      setError("")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.email || !formData.password) {
      setError("ÙŠØ±Ø¬Ù‰ Ø¥Ø¯Ø®Ø§Ù„ Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ ÙˆÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ±")
      return
    }

    setLoading(true)
    setError("")

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      })

      if (result?.error) {
        setError("Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ Ø£Ùˆ ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ± ØºÙŠØ± ØµØ­ÙŠØ­Ø©")
      } else if (result?.ok) {
        // Fetch session to get account type
        const response = await fetch("/api/auth/session")
        const session = await response.json()

        if (session?.user?.accountType) {
          // Redirect based on account type
          const redirectUrl =
            session.user.accountType === "PLAYER"
              ? "/dashboard/player"
              : "/dashboard/parent"
          
          router.push(redirectUrl)
          router.refresh()
        } else {
          router.push(callbackUrl)
          router.refresh()
        }
      }
    } catch (error) {
      setError("Ø­Ø¯Ø« Ø®Ø·Ø£ØŒ ÙŠØ±Ø¬Ù‰ Ø§Ù„Ù…Ø­Ø§ÙˆÙ„Ø© Ù„Ø§Ø­Ù‚Ø§Ù‹")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] py-8 md:py-12 px-4" dir="rtl">
      <div className="max-w-md w-full space-y-6">
        {/* Card */}
        <div className="bg-white rounded-2xl border border-[#e5e7eb] shadow-sm p-6 md:p-8">
          {/* Header */}
          <div className="text-center mb-6 md:mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2d8a4e] to-[#246d3d] rounded-2xl flex items-center justify-center shadow-lg">
                <FootballIcon className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-[#0c0c0f] font-[Shubbak] mb-2">
              ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„
            </h1>
            <p className="text-[#6b7280] font-[Shubbak] text-sm">
              Ù…Ø±Ø­Ø¨Ø§Ù‹ Ø¨Ùƒ ÙÙŠ Ù†Ø§Ø¯ÙŠ Ù…Ø¯Ù‰ Ù„ÙƒØ±Ø© Ø§Ù„Ù‚Ø¯Ù…
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 mb-6">
              <AlertCircleIcon className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
              <span className="text-red-700 font-[Shubbak] text-sm">{error}</span>
            </div>
          )}

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Email */}
            <div>
              <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <MailIcon className="w-4 h-4" strokeWidth={2} />
                Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-all font-[Shubbak] text-[#0c0c0f]"
                placeholder="example@email.com"
                dir="ltr"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="flex items-center gap-2 text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                <LockIcon className="w-4 h-4" strokeWidth={2} />
                ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ±
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-all font-[Shubbak] text-[#0c0c0f] pr-11"
                  placeholder="Ø£Ø¯Ø®Ù„ ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ±"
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
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-[#2d8a4e] hover:text-[#246d3d] transition-colors font-[Shubbak]"
              >
                Ù†Ø³ÙŠØª ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ±ØŸ
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-[#2d8a4e] text-white rounded-full hover:bg-[#246d3d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2d8a4e] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-[Shubbak] font-medium shadow-sm"
            >
              {loading ? (
                <>
                  <LoaderIcon className="w-5 h-5" strokeWidth={2} />
                  Ø¬Ø§Ø±ÙŠ ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„...
                </>
              ) : (
                <>
                  <ArrowLeftIcon className="w-5 h-5 rotate-180" strokeWidth={2} />
                  ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Links */}
        <div className="space-y-4">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#e5e7eb]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#F5F5F5] text-[#6b7280] font-[Shubbak]">Ø£Ùˆ</span>
            </div>
          </div>

          <div className="text-center space-y-3">
            <p className="text-[#6b7280] font-[Shubbak] text-sm">
              Ù„ÙŠØ³ Ù„Ø¯ÙŠÙƒ Ø­Ø³Ø§Ø¨ØŸ{" "}
              <Link
                href="/register"
                className="font-medium text-[#2d8a4e] hover:text-[#246d3d] transition-colors inline-flex items-center gap-1"
              >
                Ø³Ø¬Ù‘Ù„ Ø§Ù„Ø¢Ù†
                <ArrowLeftIcon className="w-3.5 h-3.5 rotate-180" />
              </Link>
            </p>

            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm text-[#6b7280] hover:text-[#2d8a4e] transition-colors font-[Shubbak]"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              Ø§Ù„Ø¹ÙˆØ¯Ø© Ø¥Ù„Ù‰ Ø§Ù„ØµÙØ­Ø© Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ©
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}


export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0C0C0F] via-[#1a1a2e] to-[#0C0C0F]">
        <div className="text-center text-white">جاري التحميل...</div>
      </div>
    }>
      <LoginPageContent />
    </Suspense>
  )
}
