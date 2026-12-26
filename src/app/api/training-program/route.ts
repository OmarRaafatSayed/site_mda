import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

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
        training_programs: {
          select: {
            id: true,
            title: true,
            description: true,
            fileUrl: true,
            videoUrl: true,
            uploadedAt: true,
            updatedAt: true,
          },
        },
      },
    })

    if (!playerProfile) {
      return NextResponse.json(
        { error: "Player profile not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({
      program: playerProfile.training_programs,
    })
  } catch (error) {
    console.error("Training program API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
