"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function updateParentProfile(data: {
  fullName: string
  phone?: string
}) {
  const session = await auth()

  if (!session?.user?.id || session.user.accountType !== "PARENT") {
    throw new Error("غير مصرح")
  }

  try {
    await prisma.users.update({
      where: { id: session.user.id },
      data: {
        fullName: data.fullName,
        phone: data.phone,
      },
    })

    return { success: true }
  } catch (error) {
    console.error("Failed to update profile:", error)
    throw new Error("فشل في تحديث الملف الشخصي")
  }
}

export async function changePassword(data: {
  currentPassword: string
  newPassword: string
}) {
  const session = await auth()

  if (!session?.user?.id) {
    throw new Error("غير مصرح")
  }

  try {
    const user = await prisma.users.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      throw new Error("المستخدم غير موجود")
    }

    const isValidPassword = await bcrypt.compare(
      data.currentPassword,
      user.passwordHash
    )

    if (!isValidPassword) {
      throw new Error("كلمة المرور الحالية غير صحيحة")
    }

    const newPasswordHash = await bcrypt.hash(data.newPassword, 12)

    await prisma.users.update({
      where: { id: session.user.id },
      data: { passwordHash: newPasswordHash },
    })

    return { success: true }
  } catch (error: any) {
    throw error
  }
}

export async function deleteParentAccount() {
  const session = await auth()

  if (!session?.user?.id) {
    throw new Error("غير مصرح")
  }

  try {
    // Get parent profile to unlink children
    const parentProfile = await prisma.parent_profiles.findUnique({
      where: { userId: session.user.id },
      include: {
        player_profiles: true,
      },
    })

    if (parentProfile) {
      // Set parentId to null for all children (don't delete them)
      await prisma.player_profiles.updateMany({
        where: { parentId: parentProfile.id },
        data: { parentId: null },
      })
    }

    // Delete user (cascades to ParentProfile)
    await prisma.users.delete({
      where: { id: session.user.id },
    })

    return { success: true }
  } catch (error) {
    console.error("Failed to delete account:", error)
    throw new Error("فشل في حذف الحساب")
  }
}
