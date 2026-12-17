import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

import { requireAdmin } from "@/lib/auth-helpers"

export async function GET(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const gateway = searchParams.get("gateway")

    const where: any = {}
    if (status && status !== "all") where.status = status
    if (gateway && gateway !== "all") where.gateway = gateway

    const transactions = await prisma.transactions.findMany({
      where,
      include: {
        user: {
          select: {
            fullName: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(transactions)
  } catch (error) {
    console.error("Failed to fetch transactions:", error)
    return NextResponse.json(
      { message: "فشل تحميل المعاملات" },
      { status: 500 }
    )
  }
}
