import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

import { requireAdmin } from "@/lib/auth-helpers"

export async function GET(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const { searchParams } = new URL(request.url)
    const accountType = searchParams.get("accountType")
    const status = searchParams.get("status")

    const where: any = {}
    if (accountType && accountType !== "all") where.accountType = accountType
    if (status && status !== "all") where.status = status

    const users = await prisma.users.findMany({
      where,
      include: {
        player_profiles: true,
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(users)
  } catch (error) {
    console.error("Failed to fetch users:", error)
    return NextResponse.json(
      { message: "فشل تحميل المستخدمين" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const body = await request.json()
    const { id, status, assignedProgramId, physicalLevel, sessionsRemaining, subscriptionEnd } = body

    if (!id) {
      return NextResponse.json({ message: "معرف المستخدم مطلوب" }, { status: 400 })
    }

    // Update user status if provided
    if (status) {
      await prisma.users.update({
        where: { id },
        data: { status },
      })
    }

    // Update player profile if fields provided
    if (assignedProgramId !== undefined || physicalLevel !== undefined || 
        sessionsRemaining !== undefined || subscriptionEnd !== undefined) {
      
      const user = await prisma.users.findUnique({
        where: { id },
        include: { player_profiles: true },
      })

      if (user?.player_profiles) {
        await prisma.player_profiles.update({
          where: { id: user.player_profiles.id },
          data: {
            assignedProgramId,
            physicalLevel,
            sessionsRemaining,
            subscriptionEnd,
          },
        })
      }
    }

    revalidatePath("/dashboard/player")

    return NextResponse.json({ message: "تم التحديث" })
  } catch (error) {
    console.error("Failed to update user:", error)
    return NextResponse.json(
      { message: "فشل تحديث المستخدم" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ message: "معرف المستخدم مطلوب" }, { status: 400 })
    }

    // Delete user (cascade will handle related records)
    await prisma.users.delete({
      where: { id },
    })

    return NextResponse.json({ message: "تم حذف المستخدم" })
  } catch (error) {
    console.error("Failed to delete user:", error)
    return NextResponse.json(
      { message: "فشل حذف المستخدم" },
      { status: 500 }
    )
  }
}
