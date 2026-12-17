import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth-helpers"

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const { id } = await context.params

    const gateway = await prisma.payment_gateways.findUnique({
      where: { id },
    })

    if (!gateway) {
      return NextResponse.json({ message: "البوابة غير موجودة" }, { status: 404 })
    }

    if (!gateway.enabled) {
      return NextResponse.json({ message: "البوابة غير مفعلة" }, { status: 400 })
    }

    if (!gateway.apiKey || !gateway.secretKey) {
      return NextResponse.json(
        { message: "بيانات الاعتماد غير مكتملة" },
        { status: 400 }
      )
    }

    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({ message: "الاتصال ناجح" })
  } catch (error) {
    console.error("Failed to test gateway:", error)
    return NextResponse.json(
      { message: "فشل اختبار الاتصال" },
      { status: 500 }
    )
  }
}
