import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { getSessionsRemaining } from "@/lib/external-api"

export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id || session.user.accountType !== "PLAYER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Optimized query: select only needed fields
    const playerProfile = await prisma.player_profiles.findUnique({
      where: { userId: session.user.id },
      select: {
        id: true,
        subscriptionEnd: true,
      },
    })

    if (!playerProfile) {
      return NextResponse.json(
        { error: "Player profile not found" },
        { status: 404 }
      )
    }

    // Calculate days remaining
    let daysRemaining: number | null = null
    let isExpired = false

    if (playerProfile.subscriptionEnd) {
      const now = new Date()
      const endDate = new Date(playerProfile.subscriptionEnd)
      const diffTime = endDate.getTime() - now.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      daysRemaining = diffDays > 0 ? diffDays : 0
      isExpired = diffDays < 0
    }

    // Fetch sessions remaining from external API
    const sessionsRemaining = await getSessionsRemaining(playerProfile.id)

    return NextResponse.json({
      subscriptionEnd: playerProfile.subscriptionEnd,
      daysRemaining,
      isExpired,
      sessionsRemaining,
    })
  } catch (error) {
    console.error("Subscription API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
