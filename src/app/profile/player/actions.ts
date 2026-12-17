"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { signOut } from "@/lib/auth"

export async function updatePlayerProfile(data: {
  fullName: string
  phone?: string
  position?: string
  age?: number
}) {
  const session = await auth()

  if (!session?.user?.id || session.user.accountType !== "PLAYER") {
    throw new Error("غير مصرح")
  }

  try {
    // Update User
    await prisma.users.update({
      where: { id: session.user.id },
      data: {
        fullName: data.fullName,
        phone: data.phone,
      },
    })

    // Update PlayerProfile
    await prisma.player_profiles.update({
      where: { userId: session.user.id },
      data: {
        position: data.position,
        age: data.age,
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
    // Get user with password
    const user = await prisma.users.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      throw new Error("المستخدم غير موجود")
    }

    // Verify current password
    const isValidPassword = await bcrypt.compare(
      data.currentPassword,
      user.passwordHash
    )

    if (!isValidPassword) {
      throw new Error("كلمة المرور الحالية غير صحيحة")
    }

    // Hash new password
    const newPasswordHash = await bcrypt.hash(data.newPassword, 12)

    // Update password
    await prisma.users.update({
      where: { id: session.user.id },
      data: { passwordHash: newPasswordHash },
    })

    return { success: true }
  } catch (error: any) {
    throw error
  }
}

export async function deleteAccount() {
  const session = await auth()

  if (!session?.user?.id) {
    throw new Error("غير مصرح")
  }

  try {
    // Delete user (cascades to PlayerProfile and TrainingProgram)
    await prisma.users.delete({
      where: { id: session.user.id },
    })

    return { success: true }
  } catch (error) {
    console.error("Failed to delete account:", error)
    throw new Error("فشل في حذف الحساب")
  }
}
