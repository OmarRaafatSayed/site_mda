import Link from "next/link"
import { LockIcon, ArrowLeftIcon, AlertCircleIcon } from "@/components/ui/icons"

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] py-8 md:py-12 px-4" dir="rtl">
      <div className="max-w-md w-full space-y-6">
        {/* Card */}
        <div className="bg-white rounded-2xl border border-[#e5e7eb] shadow-sm p-6 md:p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#f59e0b]/10 rounded-2xl flex items-center justify-center">
                <LockIcon className="w-8 h-8 text-[#f59e0b]" strokeWidth={2.5} />
              </div>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-[#0c0c0f] font-[Shubbak] mb-2">
              استعادة كلمة المرور
            </h1>
            <p className="text-[#6b7280] font-[Shubbak] text-sm">
              نسيت كلمة المرور؟ لا تقلق، سنساعدك
            </p>
          </div>

          {/* Info Alert */}
          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/20 rounded-xl p-4 flex items-start gap-3 mb-6">
            <AlertCircleIcon className="w-5 h-5 text-[#f59e0b] flex-shrink-0 mt-0.5" strokeWidth={2} />
            <div className="space-y-2">
              <p className="text-[#92400e] font-[Shubbak] text-sm font-medium">
                هذه الميزة قيد التطوير حالياً
              </p>
              <p className="text-[#92400e]/80 font-[Shubbak] text-sm">
                يرجى التواصل مع الإدارة عبر الواتساب أو البريد الإلكتروني لاسترجاع كلمة المرور الخاصة بك
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 p-4 bg-[#F5F5F5] rounded-xl mb-6">
            <h3 className="text-sm font-bold text-[#0c0c0f] font-[Shubbak]">
              للتواصل مع الإدارة:
            </h3>
            <div className="space-y-2 text-sm text-[#6b7280] font-[Shubbak]">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#2d8a4e]" />
                <span>واتساب: 05xxxxxxxx</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#2d8a4e]" />
                <span>البريد: info@mdafootball.com</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link
              href="/login"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-[#2d8a4e] text-white rounded-full hover:bg-[#246d3d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2d8a4e] transition-all duration-200 font-[Shubbak] font-medium shadow-sm"
            >
              <ArrowLeftIcon className="w-5 h-5" strokeWidth={2} />
              العودة إلى تسجيل الدخول
            </Link>

            <Link
              href="/"
              className="w-full flex items-center justify-center gap-2 py-3 px-6 border border-[#e5e7eb] text-[#6b7280] rounded-full hover:bg-[#F5F5F5] transition-colors font-[Shubbak] font-medium"
            >
              الصفحة الرئيسية
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
