"use client"

import { useState, useEffect } from "react"
import { Search, Eye, Edit2, Ban, Key, Trash2, X, User, Users, UserCheck, UserX, UserCog } from "lucide-react"
import { toast } from "sonner"

interface UserData {
  id: string
  email: string
  fullName: string
  phone: string | null
  accountType: string
  status: string
  createdAt: string
  player_profiles?: {
    id: string
    physicalLevel: string | null
    sessionsRemaining: number
    subscriptionEnd: string | null
    assignedProgramId: string | null
  }
}

interface UserStats {
  total: number
  active: number
  blocked: number
  players: number
  parents: number
  thisMonth: number
}

export function UsersTab() {
  const [users, setUsers] = useState<UserData[]>([])
  const [stats, setStats] = useState<UserStats>({
    total: 0,
    active: 0,
    blocked: 0,
    players: 0,
    parents: 0,
    thisMonth: 0,
  })
  const [programs, setPrograms] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [accountTypeFilter, setAccountTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null)
  const [showDetailDrawer, setShowDetailDrawer] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)

  const [editForm, setEditForm] = useState({
    assignedProgramId: "",
    physicalLevel: "",
    sessionsRemaining: "",
    subscriptionEnd: "",
  })

  useEffect(() => {
    fetchUsers()
    fetchPrograms()
  }, [accountTypeFilter, statusFilter])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (accountTypeFilter !== "all") params.append("accountType", accountTypeFilter)
      if (statusFilter !== "all") params.append("status", statusFilter)

      const res = await fetch(`/api/admin/users?${params}`)
      if (res.ok) {
        const data = await res.json()
        setUsers(data)
        
        // Calculate stats
        const now = new Date()
        const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
        
        setStats({
          total: data.length,
          active: data.filter((u: UserData) => u.status === "active").length,
          blocked: data.filter((u: UserData) => u.status === "blocked").length,
          players: data.filter((u: UserData) => u.accountType === "PLAYER").length,
          parents: data.filter((u: UserData) => u.accountType === "PARENT").length,
          thisMonth: data.filter((u: UserData) => new Date(u.createdAt) >= thisMonthStart).length,
        })
      } else {
        toast.error("فشل تحميل المستخدمين")
      }
    } catch (error) {
      console.error("Failed to fetch users:", error)
      toast.error("حدث خطأ أثناء التحميل")
    } finally {
      setLoading(false)
    }
  }

  const fetchPrograms = async () => {
    try {
      const res = await fetch("/api/admin/programs")
      if (res.ok) {
        const data = await res.json()
        setPrograms(data.filter((p: any) => p.isActive))
      }
    } catch (error) {
      console.error("Failed to fetch programs:", error)
    }
  }

  const toggleStatus = async (userId: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "blocked" : "active"

    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: userId, status: newStatus }),
      })

      if (res.ok) {
        toast.success(newStatus === "active" ? "تم تفعيل المستخدم" : "تم حظر المستخدم")
        fetchUsers()
      } else {
        toast.error("فشل تحديث حالة المستخدم")
      }
    } catch (error) {
      console.error("Failed to toggle status:", error)
      toast.error("حدث خطأ أثناء التحديث")
    }
  }

  const openDetailDrawer = (user: UserData) => {
    setSelectedUser(user)
    setShowDetailDrawer(true)
  }

  const openEditModal = (user: UserData) => {
    setSelectedUser(user)
    setEditForm({
      assignedProgramId: user.player_profiles?.assignedProgramId || "",
      physicalLevel: user.player_profiles?.physicalLevel || "",
      sessionsRemaining: user.player_profiles?.sessionsRemaining?.toString() || "0",
      subscriptionEnd: user.player_profiles?.subscriptionEnd
        ? new Date(user.player_profiles.subscriptionEnd).toISOString().split("T")[0]
        : "",
    })
    setShowEditModal(true)
  }

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedUser) return

    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedUser.id,
          assignedProgramId: editForm.assignedProgramId || null,
          physicalLevel: editForm.physicalLevel || null,
          sessionsRemaining: parseInt(editForm.sessionsRemaining) || 0,
          subscriptionEnd: editForm.subscriptionEnd
            ? new Date(editForm.subscriptionEnd).toISOString()
            : null,
        }),
      })

      if (res.ok) {
        toast.success("تم تحديث بيانات المستخدم")
        setShowEditModal(false)
        fetchUsers()
      } else {
        toast.error("فشل تحديث البيانات")
      }
    } catch (error) {
      console.error("Failed to update user:", error)
      toast.error("حدث خطأ أثناء التحديث")
    }
  }

  const resetPassword = async (userId: string) => {
    try {
      const res = await fetch("/api/admin/users/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      })

      if (res.ok) {
        const data = await res.json()
        toast.success(`كلمة المرور الجديدة: ${data.tempPassword}`)
      } else {
        toast.error("فشل إعادة تعيين كلمة المرور")
      }
    } catch (error) {
      console.error("Failed to reset password:", error)
      toast.error("حدث خطأ")
    }
  }

  const deleteUser = async (userId: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا المستخدم")) return

    try {
      const res = await fetch(`/api/admin/users?id=${userId}`, {
        method: "DELETE",
      })

      if (res.ok) {
        toast.success("تم حذف المستخدم")
        fetchUsers()
      } else {
        toast.error("فشل حذف المستخدم")
      }
    } catch (error) {
      console.error("Failed to delete user:", error)
      toast.error("حدث خطأ أثناء الحذف")
    }
  }

  const getAccountTypeBadge = (type: string) => {
    const styles = {
      PLAYER: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
      PARENT: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
      ADMIN: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
    }
    const labels = {
      PLAYER: "لاعب",
      PARENT: "ولي أمر",
      ADMIN: "مدير",
    }
    return (
      <span className={`text-xs px-2 py-1 rounded-full ${styles[type as keyof typeof styles]}`}>
        {labels[type as keyof typeof labels] || type}
      </span>
    )
  }

  const filteredUsers = users.filter((u) =>
    u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.phone?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const hasActiveFilters = accountTypeFilter !== "all" || statusFilter !== "all" || searchTerm !== ""

  const clearFilters = () => {
    setSearchTerm("")
    setAccountTypeFilter("all")
    setStatusFilter("all")
  }

  const statsCards = [
    {
      icon: Users,
      label: "إجمالي المستخدمين",
      value: stats.total,
      subtext: `+${stats.thisMonth} هذا الشهر`,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      icon: UserCheck,
      label: "المستخدمين النشطين",
      value: stats.active,
      subtext: `${((stats.active / stats.total) * 100 || 0).toFixed(0)}% من الإجمالي`,
      color: "text-green-600 dark:text-green-400",
      bg: "bg-green-100 dark:bg-green-900/30",
    },
    {
      icon: UserX,
      label: "المستخدمين المحظورين",
      value: stats.blocked,
      subtext: stats.blocked > 0 ? "يحتاج مراجعة" : "لا يوجد محظورين",
      color: "text-red-600 dark:text-red-400",
      bg: "bg-red-100 dark:bg-red-900/30",
    },
    {
      icon: UserCog,
      label: "لاعبين / أولياء أمور",
      value: `${stats.players} · ${stats.parents}`,
      subtext: `${stats.players} لاعب · ${stats.parents} ولي أمر`,
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-100 dark:bg-purple-900/30",
    },
  ]

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white">إدارة المستخدمين</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {filteredUsers.length} {filteredUsers.length === 1 ? "مستخدم" : "مستخدمين"}
              {hasActiveFilters && ` من أصل ${users.length}`}
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsCards.map((card, index) => {
            const Icon = card.icon
            return (
              <div
                key={index}
                className="bg-white dark:bg-[#1A1A1A] rounded-xl p-6 border border-[#E5E7EB] dark:border-[#2A2A2A] hover:shadow-lg dark:hover:shadow-2xl transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`${card.bg} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${card.color}`} strokeWidth={2} />
                  </div>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#0C0C0F] dark:text-white mb-1">
                    {card.value}
                  </p>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                    {card.label}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {card.subtext}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-600" />
            <input
              type="text"
              placeholder="بحث في المستخدمين..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-10 pl-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={accountTypeFilter}
              onChange={(e) => setAccountTypeFilter(e.target.value)}
              className="px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
            >
              <option value="all">جميع الأنواع</option>
              <option value="PLAYER">لاعب</option>
              <option value="PARENT">ولي أمر</option>
              <option value="ADMIN">مدير</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
            >
              <option value="all">جميع الحالات</option>
              <option value="active">نشط</option>
              <option value="blocked">محظور</option>
            </select>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">جاري التحميل...</div>
        ) : filteredUsers.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              {hasActiveFilters ? "لا توجد نتائج مطابقة" : "لا يوجد مستخدمين"}
            </p>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#1A1A1A] rounded-lg overflow-hidden border border-[#E5E7EB] dark:border-[#2A2A2A]">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F5F5F5] dark:bg-[#0C0C0F]">
                  <tr>
                    <th className="text-right px-6 py-3 text-xs font-bold uppercase text-gray-600 dark:text-gray-400">
                      المستخدم
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-bold uppercase text-gray-600 dark:text-gray-400">
                      النوع
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-bold uppercase text-gray-600 dark:text-gray-400">
                      الحالة
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-bold uppercase text-gray-600 dark:text-gray-400">
                      تاريخ التسجيل
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-bold uppercase text-gray-600 dark:text-gray-400">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-t border-[#E5E7EB] dark:border-[#2A2A2A] hover:bg-[#F5F5F5] dark:hover:bg-[#0C0C0F] transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-bold text-[#0C0C0F] dark:text-white">
                            {user.fullName}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{user.email}</p>
                          {user.phone && (
                            <p className="text-xs text-gray-600 dark:text-gray-400">{user.phone}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {getAccountTypeBadge(user.accountType)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            user.status === "active"
                              ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                              : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                          }`}
                        >
                          {user.status === "active" ? "نشط" : "محظور"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {new Date(user.createdAt).toLocaleDateString("ar-EG")}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openDetailDrawer(user)}
                            className="p-2 hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
                            title="عرض التفاصيل"
                          >
                            <Eye className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          </button>
                          {user.accountType === "PLAYER" && (
                            <button
                              onClick={() => openEditModal(user)}
                              className="p-2 hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
                              title="تعديل"
                            >
                              <Edit2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                            </button>
                          )}
                          <button
                            onClick={() => toggleStatus(user.id, user.status)}
                            className="p-2 hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
                            title={user.status === "active" ? "حظر" : "تفعيل"}
                          >
                            <Ban
                              className={`w-4 h-4 ${
                                user.status === "active"
                                  ? "text-red-500 dark:text-red-400"
                                  : "text-green-500 dark:text-green-400"
                              }`}
                            />
                          </button>
                          <button
                            onClick={() => resetPassword(user.id)}
                            className="p-2 hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
                            title="إعادة تعيين كلمة المرور"
                          >
                            <Key className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          </button>
                          <button
                            onClick={() => deleteUser(user.id)}
                            className="p-2 hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
                            title="حذف"
                          >
                            <Trash2 className="w-4 h-4 text-red-500 dark:text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Detail Drawer */}
      {showDetailDrawer && selectedUser && (
        <div className="fixed inset-0 bg-black/50 dark:bg-black/70 z-50 flex justify-end">
          <div className="bg-white dark:bg-[#1A1A1A] w-full md:w-96 h-full overflow-y-auto border-l border-[#E5E7EB] dark:border-[#2A2A2A]">
            <div className="p-6 border-b border-[#E5E7EB] dark:border-[#2A2A2A] flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#0C0C0F] dark:text-white">تفاصيل المستخدم</h3>
              <button
                onClick={() => setShowDetailDrawer(false)}
                className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#0C0C0F] dark:text-white" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-1">
                  الاسم الكامل
                </label>
                <p className="text-gray-600 dark:text-gray-400">{selectedUser.fullName}</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-1">
                  البريد الإلكتروني
                </label>
                <p className="text-gray-600 dark:text-gray-400">{selectedUser.email}</p>
              </div>

              {selectedUser.phone && (
                <div>
                  <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-1">
                    رقم الهاتف
                  </label>
                  <p className="text-gray-600 dark:text-gray-400">{selectedUser.phone}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-1">
                  نوع الحساب
                </label>
                {getAccountTypeBadge(selectedUser.accountType)}
              </div>

              {selectedUser.player_profiles && (
                <>
                  <div className="border-t border-[#E5E7EB] dark:border-[#2A2A2A] pt-6">
                    <h4 className="text-lg font-bold text-[#0C0C0F] dark:text-white mb-4">
                      معلومات اللاعب
                    </h4>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-1">
                          المستوى البدني
                        </label>
                        <p className="text-gray-600 dark:text-gray-400">
                          {selectedUser.player_profiles.physicalLevel || "غير محدد"}
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-1">
                          الجلسات المتبقية
                        </label>
                        <p className="text-gray-600 dark:text-gray-400">
                          {selectedUser.player_profiles.sessionsRemaining}
                        </p>
                      </div>

                      {selectedUser.player_profiles.subscriptionEnd && (
                        <div>
                          <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-1">
                            نهاية الاشتراك
                          </label>
                          <p className="text-gray-600 dark:text-gray-400">
                            {new Date(
                              selectedUser.player_profiles.subscriptionEnd
                            ).toLocaleDateString("ar-EG")}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1A1A1A] rounded-xl max-w-md w-full border border-[#E5E7EB] dark:border-[#2A2A2A]">
            <div className="p-6 border-b border-[#E5E7EB] dark:border-[#2A2A2A] flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#0C0C0F] dark:text-white">تعديل بيانات اللاعب</h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#0C0C0F] dark:text-white" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  البرنامج المخصص
                </label>
                <select
                  value={editForm.assignedProgramId}
                  onChange={(e) =>
                    setEditForm({ ...editForm, assignedProgramId: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                >
                  <option value="">بدون برنامج</option>
                  {programs.map((program) => (
                    <option key={program.id} value={program.id}>
                      {program.titleAr}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  المستوى البدني
                </label>
                <select
                  value={editForm.physicalLevel}
                  onChange={(e) =>
                    setEditForm({ ...editForm, physicalLevel: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                >
                  <option value="">اختر المستوى</option>
                  <option value="beginner">مبتدئ</option>
                  <option value="intermediate">متوسط</option>
                  <option value="advanced">متقدم</option>
                  <option value="elite">نخبة</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  الجلسات المتبقية
                </label>
                <input
                  type="number"
                  value={editForm.sessionsRemaining}
                  onChange={(e) =>
                    setEditForm({ ...editForm, sessionsRemaining: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] dark:text-white mb-2">
                  تاريخ نهاية الاشتراك
                </label>
                <input
                  type="date"
                  value={editForm.subscriptionEnd}
                  onChange={(e) =>
                    setEditForm({ ...editForm, subscriptionEnd: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] bg-white dark:bg-[#0C0C0F] text-[#0C0C0F] dark:text-white rounded-lg focus:outline-none focus:border-[#2d8a4e] dark:focus:border-[#a5fe3d]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB] dark:border-[#2A2A2A]">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-6 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] text-[#0C0C0F] dark:text-white rounded-lg font-bold hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#2d8a4e] text-white rounded-lg font-bold hover:bg-[#246d3d] transition-colors"
                >
                  حفظ التعديلات
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}