import Link from "next/link"
import { Navbar } from "@/components/sites/mda/Navbar"
import { Footer } from "@/components/sites/mda/Footer"
import { FileQuestion, ArrowRight } from "lucide-react"

export default function ArticleNotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <div className="mb-8 flex justify-center">
            <div className="bg-[#0C0C0F] border border-[#2d8a4e]/20 rounded-full p-8">
              <FileQuestion className="w-20 h-20 text-[#c9c5b2]" strokeWidth={1.5} />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            المقال غير موجود
          </h1>
          
          <p className="text-xl text-[#c9c5b2] mb-8">
            عذراً، المقال الذي تبحث عنه غير متوفر أو تم حذفه
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/magazine"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2d8a4e] to-[#246d3d] text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-all duration-200 shadow-lg"
            >
              <ArrowRight className="w-5 h-5" />
              العودة للمجلة
            </Link>
            
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-[#0C0C0F] border border-[#2d8a4e]/30 text-white px-8 py-4 rounded-full font-bold hover:border-[#2d8a4e] transition-all duration-200"
            >
              الصفحة الرئيسية
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
