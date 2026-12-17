import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

import { requireAdmin } from "@/lib/auth-helpers"

export async function GET(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    // Get current month date range
    const now = new Date()
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

    // Total revenue (completed transactions)
    const completedTransactions = await prisma.transactions.findMany({
      where: {
        status: "completed",
        createdAt: { gte: startOfMonth },
      },
    })

    const totalRevenue = completedTransactions.reduce(
      (sum, t) => sum + Number(t.amount),
      0
    )

    // Count by status
    const completedCount = completedTransactions.length

    const pendingCount = await prisma.transactions.count({
      where: {
        status: "pending",
        createdAt: { gte: startOfMonth },
      },
    })

    const failedCount = await prisma.transactions.count({
      where: {
        status: "failed",
        createdAt: { gte: startOfMonth },
      },
    })

    return NextResponse.json({
      totalRevenue,
      completedCount,
      pendingCount,
      failedCount,
    })
  } catch (error) {
    console.error("Failed to fetch transaction stats:", error)
    return NextResponse.json(
      { message: "فشل تحميل الإحصائيات" },
      { status: 500 }
    )
  }
}
