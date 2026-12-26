"use server"

import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { AccountType } from "@prisma/client"

interface RegisterData {
  email: string
  password: string
  fullName: string
  phone?: string
  accountType: AccountType
  position?: string
  age?: number
}

export async function registerUser(data: RegisterData) {
  try {
    // Check if email already exists
    const existingUser = await prisma.users.findUnique({
      where: { email: data.email },
    })

    if (existingUser) {
      throw new Error("البريد الإلكتروني مسجل مسبقاً")
    }

    // Hash password with bcrypt (12 rounds for security)
    const passwordHash = await bcrypt.hash(data.password, 12)

    // Create user with appropriate profile
    const user = await prisma.users.create({
      data: {
        id: crypto.randomUUID(),
        email: data.email,
        passwordHash,
        fullName: data.fullName,
        phone: data.phone,
        accountType: data.accountType,
        updatedAt: new Date(),
        ...(data.accountType === "PLAYER" && {
          player_profiles: {
            create: {
              id: crypto.randomUUID(),
              position: data.position,
              age: data.age,
            },
          },
        }),
        ...(data.accountType === "PARENT" && {
          parent_profiles: {
            create: {
              id: crypto.randomUUID(),
            },
          },
        }),
      },
    })

    return { success: true, userId: user.id }
  } catch (error: any) {
    throw error
  }
}
