import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

import { requireAdmin } from "@/lib/auth-helpers"

export async function POST(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const body = await request.json()
    const { userId } = body

    if (!userId) {
      return NextResponse.json({ message: "معرف المستخدم مطلوب" }, { status: 400 })
    }

    // Generate temporary password
    const tempPassword = Math.random().toString(36).slice(-8)

    // Hash password
    const hashedPassword = await bcrypt.hash(tempPassword, 10)

    // Update user password
    await prisma.users.update({
      where: { id: userId },
      data: { passwordHash: hashedPassword },
    })

    return NextResponse.json({ tempPassword })
  } catch (error) {
    console.error("Failed to reset password:", error)
    return NextResponse.json(
      { message: "فشل إعادة تعيين كلمة المرور" },
      { status: 500 }
    )
  }
}
