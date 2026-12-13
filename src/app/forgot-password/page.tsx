import Link from "next/link"

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="text-3xl font-bold text-gray-900">استعادة كلمة المرور</h2>
          <p className="mt-4 text-gray-600">
            هذه الميزة قيد التطوير حالياً
          </p>
          <p className="mt-2 text-sm text-gray-500">
            يرجى التواصل مع الإدارة لاسترجاع كلمة المرور
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <Link
            href="/login"
            className="w-full inline-flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#2d8a4e] hover:bg-[#246d3d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2d8a4e]"
          >
            العودة إلى تسجيل الدخول
          </Link>

          <Link
            href="/"
            className="w-full inline-flex justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  )
}
