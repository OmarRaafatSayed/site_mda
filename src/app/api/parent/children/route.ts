import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id || session.user.accountType !== "PARENT") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Optimized query: select only needed fields
    const parentProfile = await prisma.parent_profiles.findUnique({
      where: { userId: session.user.id },
      select: {
        id: true,
        children: {
          select: {
            id: true,
            userId: true,
            position: true,
            age: true,
            physicalLevel: true,
            subscriptionEnd: true,
            user: {
              select: {
                fullName: true,
                email: true,
              },
            },
          },
        },
      },
    })

    if (!parentProfile) {
      return NextResponse.json(
        { error: "Parent profile not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({
      children: parentProfile.children,
    })
  } catch (error) {
    console.error("Children API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
