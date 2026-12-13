"use client"

import { useState } from "react"
import { Lock, Eye, EyeOff, Trash2, AlertTriangle, CheckCircle2, AlertCircle } from "lucide-react"
import { changePassword, deleteParentAccount } from "../actions"
import { signOut } from "next-auth/react"

export default function SettingsTab() {
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  })
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordSuccess, setPasswordSuccess] = useState(false)
  const [passwordError, setPasswordError] = useState("")

  const [deleteLoading, setDeleteLoading] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState("")

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordLoading(true)
    setPasswordError("")
    setPasswordSuccess(false)

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError("كلمات المرور الجديدة غير متطابقة")
      setPasswordLoading(false)
      return
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordError("كلمة المرور يجب أن تكون 8 أحرف على الأقل")
      setPasswordLoading(false)
      return
    }

    try {
      const result = await changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      })

      if (result.success) {
        setPasswordSuccess(true)
        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" })
        setTimeout(() => setPasswordSuccess(false), 3000)
      }
    } catch (err: any) {
      setPasswordError(err.message || "حدث خطأ أثناء تغيير كلمة المرور")
    } finally {
      setPasswordLoading(false)
    }
  }

  const handleDeleteAccount = async () => {
    if (deleteConfirmText !== "حذف") {
      return
    }

    setDeleteLoading(true)

    try {
      await deleteParentAccount()
      await signOut({ callbackUrl: "/" })
    } catch (err: any) {
      alert(err.message || "حدث خطأ أثناء حذف الحساب")
      setDeleteLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-sm">
        <h3 className="text-xl font-bold text-[#0c0c0f] mb-6 flex items-center gap-2 font-[Shubbak]">
          <Lock className="w-5 h-5 text-[#2d8a4e]" strokeWidth={2} />
          تغيير كلمة المرور
        </h3>

        {passwordSuccess && (
          <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-4">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" strokeWidth={2} />
            <span className="font-[Shubbak]">تم تغيير كلمة المرور بنجاح</span>
          </div>
        )}

        {passwordError && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4">
            <AlertCircle className="w-5 h-5 flex-shrink-0" strokeWidth={2} />
            <span className="font-[Shubbak]">{passwordError}</span>
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
              كلمة المرور الحالية
            </label>
            <div className="relative">
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" strokeWidth={2} aria-hidden="true" />
              <input
                id="currentPassword"
                type={showPasswords.current ? "text" : "password"}
                required
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                className="w-full pr-10 pl-12 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-colors font-[Shubbak]"
              />
              <button
                type="button"
                onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-[#0c0c0f] transition-colors"
                aria-label={showPasswords.current ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              >
                {showPasswords.current ? <EyeOff className="w-5 h-5" strokeWidth={2} /> : <Eye className="w-5 h-5" strokeWidth={2} />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
              كلمة المرور الجديدة
            </label>
            <div className="relative">
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" strokeWidth={2} aria-hidden="true" />
              <input
                id="newPassword"
                type={showPasswords.new ? "text" : "password"}
                required
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                className="w-full pr-10 pl-12 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-colors font-[Shubbak]"
                minLength={8}
              />
              <button
                type="button"
                onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-[#0c0c0f] transition-colors"
                aria-label={showPasswords.new ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              >
                {showPasswords.new ? <EyeOff className="w-5 h-5" strokeWidth={2} /> : <Eye className="w-5 h-5" strokeWidth={2} />}
              </button>
            </div>
            <p className="mt-1 text-xs text-[#6b7280] font-[Shubbak]">8 أحرف على الأقل</p>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
              تأكيد كلمة المرور الجديدة
            </label>
            <div className="relative">
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" strokeWidth={2} aria-hidden="true" />
              <input
                id="confirmPassword"
                type={showPasswords.confirm ? "text" : "password"}
                required
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                className="w-full pr-10 pl-12 py-3 border border-[#e5e7eb] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d8a4e] focus:border-transparent transition-colors font-[Shubbak]"
              />
              <button
                type="button"
                onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-[#0c0c0f] transition-colors"
                aria-label={showPasswords.confirm ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
              >
                {showPasswords.confirm ? <EyeOff className="w-5 h-5" strokeWidth={2} /> : <Eye className="w-5 h-5" strokeWidth={2} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={passwordLoading}
              className="flex items-center gap-2 px-6 py-3 bg-[#2d8a4e] text-white rounded-full hover:bg-[#246d3d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2d8a4e] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-[Shubbak] font-medium shadow-sm"
            >
              {passwordLoading ? "جاري التغيير..." : "تغيير كلمة المرور"}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-red-700 mb-4 flex items-center gap-2 font-[Shubbak]">
          <AlertTriangle className="w-5 h-5" strokeWidth={2} />
          منطقة الخطر
        </h3>
        <p className="text-red-600 mb-4 font-[Shubbak]">
          حذف الحساب إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك بشكل دائم.
        </p>
        <button
          onClick={() => setShowDeleteModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all duration-200 font-[Shubbak] font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600 shadow-sm"
        >
          <Trash2 className="w-4 h-4" strokeWidth={2} />
          حذف الحساب نهائياً
        </button>
      </div>

      {showDeleteModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowDeleteModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-red-600" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-[#0c0c0f] font-[Shubbak]">تأكيد حذف الحساب</h3>
              </div>
              
              <p className="text-[#6b7280] mb-4 font-[Shubbak]">
                هذا الإجراء لا يمكن التراجع عنه. سيتم حذف جميع بياناتك بشكل دائم.
              </p>
              
              <div className="mb-6">
                <label htmlFor="deleteConfirm" className="block text-sm font-medium text-[#6b7280] mb-2 font-[Shubbak]">
                  اكتب <span className="font-bold text-red-600">حذف</span> للتأكيد
                </label>
                <input
                  id="deleteConfirm"
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-red-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent font-[Shubbak]"
                  placeholder="اكتب: حذف"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  disabled={deleteLoading}
                  className="flex-1 px-6 py-3 border-2 border-[#e5e7eb] text-[#0c0c0f] rounded-xl hover:bg-gray-50 transition-colors font-[Shubbak] font-medium disabled:opacity-50"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleDeleteAccount}
                  disabled={deleteConfirmText !== "حذف" || deleteLoading}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-[Shubbak] font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {deleteLoading ? "جاري الحذف..." : "حذف الحساب"}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
