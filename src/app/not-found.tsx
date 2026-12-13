import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4" dir="rtl">
      <div className="text-center">
        <div className="text-9xl font-bold text-[#2d8a4e] mb-4">404</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">الصفحة غير موجودة</h1>
        <p className="text-lg text-gray-600 mb-8">
          عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-[#2d8a4e] text-white rounded-lg hover:bg-[#246d3d] transition-colors"
          >
            العودة للصفحة الرئيسية
          </Link>
          <Link
            href="/login"
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            تسجيل الدخول
          </Link>
        </div>
      </div>
    </div>
  )
}
