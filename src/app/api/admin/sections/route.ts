import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth-helpers"
import { revalidatePath } from "next/cache"

const PAGE_PATHS: Record<string, string[]> = {
  home: ["/", "/en"],
  programs: ["/programs", "/en/programs"],
  team: ["/team", "/en/team"],
  faq: ["/faq", "/en/faq"],
  contact: ["/contact-us", "/en/contact-us"],
  story: ["/story", "/en/story"],
  firstTeam: ["/first-team", "/en/first-team"],
  magazine: ["/magazine", "/en/magazine"],
}

export async function GET(request: NextRequest) {
  const { error } = await requireAdmin()
  if (error) return error

  const { searchParams } = new URL(request.url)
  const page = searchParams.get("page")

  try {
    const sections = await prisma.sections.findMany({
      where: page ? { page } : undefined,
      orderBy: { order: "asc" },
    })
    return NextResponse.json(sections)
  } catch (error) {
    console.error("Failed to fetch sections:", error)
    return NextResponse.json({ message: "Failed to fetch sections" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const { error } = await requireAdmin()
  if (error) return error

  const body = await request.json()

  try {
    const section = await prisma.sections.create({
      data: {
        page: body.page,
        sectionKey: body.sectionKey,
        data: body.data || {},
        order: body.order || 0,
        isVisible: body.isVisible !== false,
      },
    })

    // Revalidate affected pages
    const paths = PAGE_PATHS[body.page] || []
    paths.forEach((path) => revalidatePath(path))

    return NextResponse.json(section, { status: 201 })
  } catch (error) {
    console.error("Failed to create section:", error)
    return NextResponse.json({ message: "Failed to create section" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  const { error } = await requireAdmin()
  if (error) return error

  const body = await request.json()
  const { id, ...updateData } = body

  if (!id) {
    return NextResponse.json({ message: "Section ID is required" }, { status: 400 })
  }

  try {
    const section = await prisma.sections.update({
      where: { id },
      data: updateData,
    })

    // Revalidate affected pages
    const paths = PAGE_PATHS[section.page] || []
    paths.forEach((path) => revalidatePath(path))

    return NextResponse.json(section)
  } catch (error) {
    console.error("Failed to update section:", error)
    return NextResponse.json({ message: "Failed to update section" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  const { error } = await requireAdmin()
  if (error) return error

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")

  if (!id) {
    return NextResponse.json({ message: "Section ID is required" }, { status: 400 })
  }

  try {
    const section = await prisma.sections.findUnique({ where: { id } })
    
    if (section) {
      await prisma.sections.delete({ where: { id } })

      // Revalidate affected pages
      const paths = PAGE_PATHS[section.page] || []
      paths.forEach((path) => revalidatePath(path))
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Failed to delete section:", error)
    return NextResponse.json({ message: "Failed to delete section" }, { status: 500 })
  }
}