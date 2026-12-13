"use client"

import { useEffect } from "react"
import Link from "next/link"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application error:", error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4" dir="rtl">
      <div className="text-center max-w-md">
        <div className="text-7xl mb-4">⚠️</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">حدث خطأ غير متوقع</h1>
        <p className="text-gray-600 mb-2">
          نعتذر عن هذا الإزعاج. حدث خطأ أثناء معالجة طلبك.
        </p>
        {error.digest && (
          <p className="text-sm text-gray-500 mb-6">
            رمز الخطأ: {error.digest}
          </p>
        )}
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-[#2d8a4e] text-white rounded-lg hover:bg-[#246d3d] transition-colors"
          >
            حاول مرة أخرى
          </button>
          <Link
            href="/"
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            العودة للصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  )
}
