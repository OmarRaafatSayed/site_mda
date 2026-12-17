"use client"

import { useState, useEffect, useCallback } from "react"
import { Upload, Trash2, Copy, Image as ImageIcon, FileVideo, FileText, Search, X } from "lucide-react"
import { toast } from "sonner"

interface MediaAsset {
  id: string
  filename: string
  url: string
  type: string
  size: number
  folder: string
  alt: string | null
  createdAt: string
}

export function MediaTab() {
  const [assets, setAssets] = useState<MediaAsset[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [folderFilter, setFolderFilter] = useState("all")
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    fetchAssets()
  }, [folderFilter])

  const fetchAssets = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (folderFilter !== "all") params.append("folder", folderFilter)
      if (searchTerm) params.append("q", searchTerm)

      const res = await fetch(`/api/admin/media?${params}`)
      if (res.ok) {
        const data = await res.json()
        setAssets(data)
      } else {
        toast.error("فشل تحميل الوسائط")
      }
    } catch (error) {
      console.error("Failed to fetch assets:", error)
      toast.error("حدث خطأ أثناء التحميل")
    } finally {
      setLoading(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = Array.from(e.dataTransfer.files)
    await uploadFiles(files)
  }

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return
    const files = Array.from(e.target.files)
    await uploadFiles(files)
  }

  const uploadFiles = async (files: File[]) => {
    setUploading(true)

    for (const file of files) {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("folder", folderFilter === "all" ? "general" : folderFilter)

      try {
        const res = await fetch("/api/admin/media", {
          method: "POST",
          body: formData,
        })

        if (res.ok) {
          toast.success(`تم رفع ${file.name}`)
        } else {
          toast.error(`فشل رفع ${file.name}`)
        }
      } catch (error) {
        console.error("Failed to upload file:", error)
        toast.error(`خطأ في رفع ${file.name}`)
      }
    }

    setUploading(false)
    fetchAssets()
  }

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url)
    toast.success("تم نسخ الرابط")
  }

  const deleteAsset = async (id: string, filename: string) => {
    if (!confirm(`هل أنت متأكد من حذف ${filename}؟`)) return

    try {
      const res = await fetch(`/api/admin/media/${id}`, {
        method: "DELETE",
      })

      if (res.ok) {
        toast.success("تم حذف الملف")
        fetchAssets()
      } else {
        toast.error("فشل حذف الملف")
      }
    } catch (error) {
      console.error("Failed to delete asset:", error)
      toast.error("حدث خطأ أثناء الحذف")
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  const getIcon = (type: string) => {
    if (type.startsWith("image/")) return <ImageIcon className="w-6 h-6" />
    if (type.startsWith("video/")) return <FileVideo className="w-6 h-6" />
    return <FileText className="w-6 h-6" />
  }

  const filteredAssets = assets.filter((asset) =>
    asset.filename.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white">مكتبة الوسائط</h2>
          <p className="text-sm text-[#0C0C0F]/60 mt-1">
            {assets.length} {assets.length === 1 ? "ملف" : "ملفات"}
          </p>
        </div>
      </div>

      {/* Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? "border-[#2d8a4e] bg-[#2d8a4e]/5"
            : "border-[#0C0C0F]/20 hover:border-[#2d8a4e]"
        }`}
      >
        <Upload className="w-12 h-12 text-[#0C0C0F]/40 mx-auto mb-4" />
        <p className="text-[#0C0C0F] font-bold mb-2">
          اسحب الملفات هنا أو انقر للاختيار
        </p>
        <p className="text-sm text-[#0C0C0F]/60 mb-4">
          يدعم الصور والفيديوهات و PDF (حد أقصى 10MB لكل ملف)
        </p>
        <label className="inline-block px-6 py-2 bg-[#2d8a4e] text-white rounded-lg font-bold hover:bg-[#246d3d] transition-colors cursor-pointer">
          اختر الملفات
          <input
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            disabled={uploading}
          />
        </label>
        {uploading && (
          <p className="text-sm text-[#2d8a4e] mt-4 font-bold">جاري الرفع...</p>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-gray-600" />
          <input
            type="text"
            placeholder="بحث في الملفات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2 border border-[#0C0C0F]/20 rounded-lg focus:outline-none focus:border-[#2d8a4e]"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {["all", "team", "programs", "articles", "general"].map((folder) => (
            <button
              key={folder}
              onClick={() => setFolderFilter(folder)}
              className={`px-4 py-2 rounded-lg font-bold transition-colors ${
                folderFilter === folder
                  ? "bg-[#2d8a4e] text-white"
                  : "bg-[#F5F5F5] text-[#0C0C0F] hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A]"
              }`}
            >
              {folder === "all"
                ? "الكل"
                : folder === "team"
                ? "الفريق"
                : folder === "programs"
                ? "البرامج"
                : folder === "articles"
                ? "المقالات"
                : "عام"}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-12 text-gray-600 dark:text-gray-400">جاري التحميل...</div>
      ) : filteredAssets.length === 0 ? (
        <div className="text-center py-12">
          <ImageIcon className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
          <p className="text-[#0C0C0F]/60 mb-4">
            {searchTerm ? "لا توجد ملفات مطابقة" : "لا توجد ملفات"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              className="group relative bg-[#F5F5F5] rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Preview */}
              <div className="aspect-square bg-[#E0E0E0] flex items-center justify-center">
                {asset.type.startsWith("image/") ? (
                  <img
                    src={asset.url}
                    alt={asset.filename}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-gray-500 dark:text-gray-600">{getIcon(asset.type)}</div>
                )}
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => copyUrl(asset.url)}
                  className="p-2 bg-white dark:bg-[#1A1A1A] rounded-lg hover:bg-[#F5F5F5] transition-colors"
                  title="نسخ الرابط"
                >
                  <Copy className="w-5 h-5 text-[#0C0C0F] dark:text-white" />
                </button>
                <button
                  onClick={() => deleteAsset(asset.id, asset.filename)}
                  className="p-2 bg-white dark:bg-[#1A1A1A] rounded-lg hover:bg-red-50 transition-colors"
                  title="حذف"
                >
                  <Trash2 className="w-5 h-5 text-red-500" />
                </button>
              </div>

              {/* Info */}
              <div className="p-3">
                <p className="text-sm font-bold text-[#0C0C0F] truncate mb-1">
                  {asset.filename}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                  <span>{formatFileSize(asset.size)}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      asset.folder === "team"
                        ? "bg-blue-100 text-blue-700"
                        : asset.folder === "programs"
                        ? "bg-purple-100 text-purple-700"
                        : asset.folder === "articles"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {asset.folder === "team"
                      ? "فريق"
                      : asset.folder === "programs"
                      ? "برامج"
                      : asset.folder === "articles"
                      ? "مقالات"
                      : "عام"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
