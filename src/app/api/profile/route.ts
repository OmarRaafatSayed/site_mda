import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Optimized query: select only needed fields
    const user = await prisma.users.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        email: true,
        fullName: true,
        phone: true,
        accountType: true,
        player_profiles: {
          select: {
            id: true,
            position: true,
            age: true,
            physicalLevel: true,
            subscriptionEnd: true,
          },
        },
        parent_profiles: {
          select: {
            id: true,
          },
        },
      },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      accountType: user.accountType,
      playerProfile: user.player_profiles,
      parentProfile: user.parent_profiles,
    })
  } catch (error) {
    console.error("Profile API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
