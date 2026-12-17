import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

import { requireAdmin } from "@/lib/auth-helpers"

export async function POST(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const body = await request.json()
    const { userId, programId, amount, reference } = body

    // Verify user exists
    const user = await prisma.users.findUnique({
      where: { id: userId },
      include: { player_profiles: true },
    })

    if (!user) {
      return NextResponse.json({ message: "المستخدم غير موجود" }, { status: 404 })
    }

    // Create transaction
    const transaction = await prisma.transactions.create({
      data: {
        userId,
        amount: parseFloat(amount),
        currency: "EGP",
        gateway: "manual",
        status: "completed",
        reference,
        programId: programId || null,
      },
    })

    // If programId provided, create/update subscription
    if (programId && user.player_profiles) {
      const program = await prisma.programs.findUnique({
        where: { id: programId },
      })

      if (program) {
        const startDate = new Date()
        const endDate = new Date()
        if (program.durationWeeks) {
          endDate.setDate(endDate.getDate() + program.durationWeeks * 7)
        } else {
          endDate.setDate(endDate.getDate() + 30) // Default 30 days
        }

        await prisma.subscriptions.create({
          data: {
            playerId: user.player_profiles.id,
            programId,
            startDate,
            endDate,
            sessionsTotal: program.totalSessions || 0,
            sessionsUsed: 0,
            status: "active",
          },
        })

        // Update player profile
        await prisma.player_profiles.update({
          where: { id: user.player_profiles.id },
          data: {
            assignedProgramId: programId,
            sessionsRemaining: program.totalSessions || 0,
            subscriptionEnd: endDate,
          },
        })

        revalidatePath("/dashboard/player")
      }
    }

    return NextResponse.json(transaction)
  } catch (error) {
    console.error("Failed to create manual payment:", error)
    return NextResponse.json(
      { message: "فشل تسجيل الدفعة" },
      { status: 500 }
    )
  }
}
