// Dynamic import wrapper for heavy TrainingTab component
"use client"

import dynamic from "next/dynamic"

// Dynamic import with loading state
const TrainingTab = dynamic(() => import("./TrainingTab"), {
  loading: () => (
    <div className="text-center py-12">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#2d8a4e]"></div>
      <p className="mt-4 text-gray-600">جاري التحميل...</p>
    </div>
  ),
  ssr: true, // Keep SSR for SEO
})

export default TrainingTab
