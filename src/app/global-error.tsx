"use client"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
          <div className="text-center max-w-md">
            <div className="text-7xl mb-4">❌</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">خطأ خطير</h1>
            <p className="text-gray-600 mb-6">
              حدث خطأ خطير في التطبيق. يرجى تحديث الصفحة أو المحاولة لاحقاً.
            </p>
            {error.digest && (
              <p className="text-sm text-gray-500 mb-6">
                رمز الخطأ: {error.digest}
              </p>
            )}
            <button
              onClick={reset}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              إعادة تحميل الصفحة
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
