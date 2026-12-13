"use client"

import { useState, useEffect } from "react"
import { Dumbbell, FileDown, PlayCircle, Lightbulb, Calendar, AlertCircle } from "lucide-react"

interface TrainingProgram {
  title: string
  description: string | null
  fileUrl: string | null
  videoUrl: string | null
  uploadedAt: string
  updatedAt: string
}

export default function TrainingTab() {
  const [loading, setLoading] = useState(true)
  const [program, setProgram] = useState<TrainingProgram | null>(null)

  useEffect(() => {
    const fetchProgram = async () => {
      try {
        const response = await fetch("/api/training-program")
        if (response.ok) {
          const data = await response.json()
          setProgram(data.program)
        }
      } catch (err) {
        console.error("Failed to fetch training program:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchProgram()
  }, [])

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-gray-200 rounded-lg w-1/3 animate-pulse" />
        <div className="h-32 bg-gray-200 rounded-xl animate-pulse" />
        <div className="h-48 bg-gray-200 rounded-xl animate-pulse" />
      </div>
    )
  }

  if (!program) {
    return (
      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-12 shadow-sm">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-[#f0fdf4] flex items-center justify-center mb-4">
            <Dumbbell className="w-10 h-10 text-[#6b7280]" strokeWidth={2} />
          </div>
          <h3 className="text-xl font-bold text-[#0c0c0f] mb-2 font-[Shubbak]">لم يتم رفع برنامج تدريبي بعد</h3>
          <p className="text-[#6b7280] max-w-md font-[Shubbak]">سيتم إضافة برنامجك التدريبي قريباً من قبل المدرب</p>
        </div>
      </div>
    )
  }

  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11 ? match[2] : null
  }

  const youtubeId = program.videoUrl ? getYouTubeId(program.videoUrl) : null

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-sm">
        <h3 className="text-2xl font-bold text-[#0c0c0f] mb-2 font-[Shubbak]">{program.title}</h3>
        {program.description && (
          <p className="text-[#6b7280] leading-relaxed font-[Shubbak]">{program.description}</p>
        )}
        
        <div className="flex items-center gap-2 text-sm text-[#6b7280] mt-4 font-[Shubbak]">
          <Calendar className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>تاريخ الرفع: {new Date(program.uploadedAt).toLocaleDateString("ar-SA")}</span>
          <span className="mx-2">•</span>
          <span>آخر تحديث: {new Date(program.updatedAt).toLocaleDateString("ar-SA")}</span>
        </div>
      </div>

      {program.fileUrl && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                <FileDown className="w-6 h-6 text-blue-600" strokeWidth={2} />
              </div>
              <div>
                <h4 className="font-bold text-[#0c0c0f] font-[Shubbak]">ملف البرنامج التدريبي (PDF)</h4>
                <p className="text-sm text-[#6b7280] font-[Shubbak]">قم بتحميل الملف لعرض تفاصيل التمارين</p>
              </div>
            </div>
            <a
              href={program.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-[#2d8a4e] text-white rounded-full hover:bg-[#246d3d] transition-all duration-200 focus:ring-2 focus:ring-[#2d8a4e] focus:ring-offset-2 font-[Shubbak] font-medium shadow-sm"
            >
              <FileDown className="w-4 h-4" strokeWidth={2} />
              <span>تحميل PDF</span>
            </a>
          </div>
        </div>
      )}

      {youtubeId && (
        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-sm">
          <h4 className="font-bold text-[#0c0c0f] mb-4 flex items-center gap-2 font-[Shubbak]">
            <PlayCircle className="w-5 h-5 text-[#2d8a4e]" strokeWidth={2} />
            فيديو شرح البرنامج
          </h4>
          <div className="aspect-video rounded-xl overflow-hidden bg-black shadow-md">
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title="Training Program Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      )}

      {program.videoUrl && !youtubeId && (
        <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                <PlayCircle className="w-6 h-6 text-purple-600" strokeWidth={2} />
              </div>
              <div>
                <h4 className="font-bold text-[#0c0c0f] font-[Shubbak]">فيديو شرح البرنامج</h4>
                <p className="text-sm text-[#6b7280] font-[Shubbak]">افتح الرابط لمشاهدة الفيديو</p>
              </div>
            </div>
            <a
              href={program.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-[#2d8a4e] text-white rounded-full hover:bg-[#246d3d] transition-all duration-200 font-[Shubbak] font-medium shadow-sm"
            >
              <PlayCircle className="w-4 h-4" strokeWidth={2} />
              <span>مشاهدة الفيديو</span>
            </a>
          </div>
        </div>
      )}

      <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
        <h4 className="font-bold text-[#0c0c0f] mb-3 flex items-center gap-2 font-[Shubbak]">
          <Lightbulb className="w-5 h-5 text-green-600" strokeWidth={2} />
          نصائح مهمة
        </h4>
        <ul className="text-sm text-[#6b7280] space-y-2 mr-6 list-disc font-[Shubbak]">
          <li>اتبع البرنامج بدقة للحصول على أفضل النتائج</li>
          <li>لا تتردد في سؤال المدرب عن أي تمرين غير واضح</li>
          <li>احرص على الإحماء قبل التمارين والتبريد بعدها</li>
          <li>اشرب الماء بكميات كافية أثناء التدريب</li>
        </ul>
      </div>
    </div>
  )
}
