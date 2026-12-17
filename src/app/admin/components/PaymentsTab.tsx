"use client"

import { useState, useEffect } from "react"
import { Plus, Download, Search, Filter, DollarSign, TrendingUp, Clock, CheckCircle } from "lucide-react"
import { toast } from "sonner"

interface Transaction {
  id: string
  userId: string
  user: {
    fullName: string
    email: string
  }
  amount: number
  currency: string
  gateway: string
  status: string
  reference: string | null
  programId: string | null
  createdAt: string
}

interface Stats {
  totalRevenue: number
  completedCount: number
  pendingCount: number
  failedCount: number
}

export function PaymentsTab() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [gatewayFilter, setGatewayFilter] = useState("all")
  const [showManualModal, setShowManualModal] = useState(false)

  // Manual payment form
  const [manualForm, setManualForm] = useState({
    userId: "",
    programId: "",
    amount: "",
    reference: "",
  })

  useEffect(() => {
    fetchTransactions()
    fetchStats()
  }, [statusFilter, gatewayFilter])

  const fetchTransactions = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (statusFilter !== "all") params.append("status", statusFilter)
      if (gatewayFilter !== "all") params.append("gateway", gatewayFilter)

      const res = await fetch(`/api/admin/transactions?${params}`)
      if (res.ok) {
        const data = await res.json()
        setTransactions(data)
      } else {
        toast.error("فشل تحميل المعاملات")
      }
    } catch (error) {
      console.error("Failed to fetch transactions:", error)
      toast.error("حدث خطأ أثناء التحميل")
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/transactions/stats")
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error)
    }
  }

  const handleManualPayment = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const res = await fetch("/api/admin/transactions/manual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(manualForm),
      })

      if (res.ok) {
        toast.success("تم تسجيل الدفعة")
        setShowManualModal(false)
        setManualForm({ userId: "", programId: "", amount: "", reference: "" })
        fetchTransactions()
        fetchStats()
      } else {
        const error = await res.json()
        toast.error(error.message || "فشل تسجيل الدفعة")
      }
    } catch (error) {
      console.error("Failed to create manual payment:", error)
      toast.error("حدث خطأ أثناء التسجيل")
    }
  }

  const exportCSV = () => {
    const csv = [
      ["التاريخ", "المستخدم", "المبلغ", "البوابة", "الحالة", "المرجع"],
      ...transactions.map((t) => [
        new Date(t.createdAt).toLocaleDateString("ar-EG"),
        t.user.fullName,
        `${t.amount} ${t.currency}`,
        t.gateway,
        t.status,
        t.reference || "",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `transactions_${Date.now()}.csv`
    link.click()

    toast.success("تم تصدير الملف")
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      completed: "bg-green-100 text-green-700",
      pending: "bg-amber-100 text-amber-700",
      failed: "bg-red-100 text-red-700",
      refunded: "bg-gray-100 text-gray-700",
    }
    const labels = {
      completed: "مكتمل",
      pending: "قيد الانتظار",
      failed: "فشل",
      refunded: "مسترجع",
    }
    return (
      <span className={`text-xs px-2 py-1 rounded-full ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels] || status}
      </span>
    )
  }

  const getGatewayLabel = (gateway: string) => {
    const labels: Record<string, string> = {
      fawry: "فوري",
      paymob: "باي موب",
      vodafone: "فودافون كاش",
      manual: "يدوي",
    }
    return labels[gateway] || gateway
  }

  const filteredTransactions = transactions.filter((t) =>
    t.user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.reference?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0C0C0F] dark:text-white">إدارة المدفوعات</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {transactions.length} {transactions.length === 1 ? "معاملة" : "معاملات"}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={exportCSV}
              className="bg-[#F5F5F5] text-[#0C0C0F] dark:text-white px-4 py-2 rounded-lg font-bold hover:bg-[#E0E0E0] dark:hover:bg-[#2A2A2A] transition-colors flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              تصدير CSV
            </button>
            <button
              onClick={() => setShowManualModal(true)}
              className="bg-[#2d8a4e] text-white px-4 py-2 rounded-lg font-bold hover:bg-[#246d3d] transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              تسجيل دفعة
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-[#1A1A1A] rounded-lg p-6 border border-transparent dark:border-[#2A2A2A]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">إجمالي الإيرادات</span>
                <div className="p-2 rounded-lg bg-[#2d8a4e]/10 dark:bg-[#2d8a4e]/20">
                  <DollarSign className="w-5 h-5 text-[#2d8a4e] dark:text-[#a5fe3d]" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#0C0C0F] dark:text-white">
                {stats.totalRevenue.toLocaleString()} EGP
              </p>
            </div>

            <div className="bg-white dark:bg-[#1A1A1A] rounded-lg p-6 border border-transparent dark:border-[#2A2A2A]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">معاملات مكتملة</span>
                <div className="p-2 rounded-lg bg-green-500/10 dark:bg-green-500/20">
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#0C0C0F] dark:text-white">
                {stats.completedCount}
              </p>
            </div>

            <div className="bg-white dark:bg-[#1A1A1A] rounded-lg p-6 border border-transparent dark:border-[#2A2A2A]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">قيد الانتظار</span>
                <div className="p-2 rounded-lg bg-amber-500/10 dark:bg-amber-500/20">
                  <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#0C0C0F] dark:text-white">
                {stats.pendingCount}
              </p>
            </div>

            <div className="bg-white dark:bg-[#1A1A1A] rounded-lg p-6 border border-transparent dark:border-[#2A2A2A]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">فشلت</span>
                <div className="p-2 rounded-lg bg-red-500/10 dark:bg-red-500/20">
                  <TrendingUp className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#0C0C0F] dark:text-white">
                {stats.failedCount}
              </p>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0C0C0F] dark:text-white/40" />
            <input
              type="text"
              placeholder="بحث في المعاملات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-10 pl-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            >
              <option value="all">جميع الحالات</option>
              <option value="completed">مكتمل</option>
              <option value="pending">قيد الانتظار</option>
              <option value="failed">فشل</option>
              <option value="refunded">مسترجع</option>
            </select>

            <select
              value={gatewayFilter}
              onChange={(e) => setGatewayFilter(e.target.value)}
              className="px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
            >
              <option value="all">جميع البوابات</option>
              <option value="fawry">فوري</option>
              <option value="paymob">باي موب</option>
              <option value="vodafone">فودافون كاش</option>
              <option value="manual">يدوي</option>
            </select>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="text-center py-12 text-[#0C0C0F] dark:text-white/60">جاري التحميل...</div>
        ) : filteredTransactions.length === 0 ? (
          <div className="text-center py-12">
            <DollarSign className="w-16 h-16 text-[#0C0C0F] dark:text-white/20 mx-auto mb-4" />
            <p className="text-[#0C0C0F] dark:text-white/60">لا توجد معاملات</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#1A1A1A] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F5F5F5] dark:bg-[#1A1A1A]">
                  <tr>
                    <th className="text-right px-6 py-3 text-sm font-bold text-[#0C0C0F] dark:text-white">
                      التاريخ
                    </th>
                    <th className="text-right px-6 py-3 text-sm font-bold text-[#0C0C0F] dark:text-white">
                      المستخدم
                    </th>
                    <th className="text-right px-6 py-3 text-sm font-bold text-[#0C0C0F] dark:text-white">
                      المبلغ
                    </th>
                    <th className="text-right px-6 py-3 text-sm font-bold text-[#0C0C0F] dark:text-white">
                      البوابة
                    </th>
                    <th className="text-right px-6 py-3 text-sm font-bold text-[#0C0C0F] dark:text-white">
                      الحالة
                    </th>
                    <th className="text-right px-6 py-3 text-sm font-bold text-[#0C0C0F] dark:text-white">
                      المرجع
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="border-t border-[#E5E7EB] dark:border-[#2A2A2A] hover:bg-[#F5F5F5] dark:bg-[#1A1A1A] transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-[#0C0C0F] dark:text-white">
                        {new Date(transaction.createdAt).toLocaleString("ar-EG", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-bold text-[#0C0C0F] dark:text-white">
                            {transaction.user.fullName}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {transaction.user.email}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-[#0C0C0F] dark:text-white">
                        {transaction.amount} {transaction.currency}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#0C0C0F] dark:text-white">
                        {getGatewayLabel(transaction.gateway)}
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(transaction.status)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {transaction.reference || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Manual Payment Modal */}
      {showManualModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1A1A1A] rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-[#E5E7EB] dark:border-[#2A2A2A]">
              <h3 className="text-xl font-bold text-[#0C0C0F] dark:text-white">تسجيل دفعة يدوية</h3>
            </div>

            <form onSubmit={handleManualPayment} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                  معرف المستخدم *
                </label>
                <input
                  type="text"
                  required
                  value={manualForm.userId}
                  onChange={(e) =>
                    setManualForm({ ...manualForm, userId: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                  معرف البرنامج
                </label>
                <input
                  type="text"
                  value={manualForm.programId}
                  onChange={(e) =>
                    setManualForm({ ...manualForm, programId: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                  المبلغ *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={manualForm.amount}
                  onChange={(e) =>
                    setManualForm({ ...manualForm, amount: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0C0C0F] mb-2">
                  رقم المرجع
                </label>
                <input
                  type="text"
                  value={manualForm.reference}
                  onChange={(e) =>
                    setManualForm({ ...manualForm, reference: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg focus:outline-none focus:border-[#2d8a4e]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="px-6 py-2 border border-[#E5E7EB] dark:border-[#2A2A2A] rounded-lg font-bold hover:bg-[#F5F5F5] dark:bg-[#1A1A1A] transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#2d8a4e] text-white rounded-lg font-bold hover:bg-[#246d3d] transition-colors"
                >
                  تسجيل
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
