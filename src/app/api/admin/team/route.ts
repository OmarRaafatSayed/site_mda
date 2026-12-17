import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth-helpers"
import { revalidatePath } from "next/cache"

export async function GET() {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const members = await prisma.team_members.findMany({
      orderBy: { order: "asc" },
    })

    return NextResponse.json(members)
  } catch (error) {
    console.error("Error fetching team:", error)
    return NextResponse.json({ error: "Failed to fetch team" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const body = await req.json()
    const { nameAr, titleAr, bio, imageUrl, order } = body

    if (!nameAr || !titleAr) {
      return NextResponse.json({ error: "Name and title are required" }, { status: 400 })
    }

    const member = await prisma.team_members.create({
      data: {
        id: `team_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        nameAr,
        titleAr,
        bio,
        imageUrl,
        order,
        isActive: true,
        updatedAt: new Date(),
      },
    })

    revalidatePath("/team")
    revalidatePath("/en/team")

    return NextResponse.json(member, { status: 201 })
  } catch (error) {
    console.error("Error creating team member:", error)
    return NextResponse.json({ error: "Failed to create team member" }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const body = await req.json()
    const { id, ...data } = body

    if (!id) {
      return NextResponse.json({ error: "Member ID is required" }, { status: 400 })
    }

    const member = await prisma.team_members.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    })

    revalidatePath("/team")
    revalidatePath("/en/team")

    return NextResponse.json(member)
  } catch (error) {
    console.error("Error updating team member:", error)
    return NextResponse.json({ error: "Failed to update team member" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Member ID is required" }, { status: 400 })
    }

    await prisma.team_members.delete({
      where: { id },
    })

    revalidatePath("/team")
    revalidatePath("/en/team")

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting team member:", error)
    return NextResponse.json({ error: "Failed to delete team member" }, { status: 500 })
  }
}
