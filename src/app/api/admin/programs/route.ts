import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { requireAdmin } from "@/lib/auth-helpers"

export async function GET(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const programs = await prisma.programs.findMany({
      orderBy: { order: "asc" },
    })

    return NextResponse.json(programs)
  } catch (error) {
    console.error("Failed to fetch programs:", error)
    return NextResponse.json(
      { message: "فشل تحميل البرامج" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const body = await request.json()

    const program = await prisma.programs.create({
      data: {
        slug: body.slug,
        titleAr: body.titleAr,
        titleEn: body.titleEn,
        descriptionAr: body.descriptionAr,
        descriptionEn: body.descriptionEn,
        price: body.price,
        durationWeeks: body.durationWeeks,
        sessionsPerWeek: body.sessionsPerWeek,
        totalSessions: body.totalSessions,
        imageUrl: body.imageUrl,
        icon: body.icon,
        category: body.category,
        features: body.features || [],
        isActive: true,
        order: body.order || 0,
      },
    })

    revalidatePath("/")
    revalidatePath("/programs")
    revalidatePath("/en/programs")
    revalidatePath(`/${body.slug}`)
    revalidatePath(`/en/${body.slug}`)

    return NextResponse.json(program)
  } catch (error) {
    console.error("Failed to create program:", error)
    return NextResponse.json(
      { message: "فشل إضافة البرنامج" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const body = await request.json()
    const { id, ...updateData } = body

    if (!id) {
      return NextResponse.json(
        { message: "معرف البرنامج مطلوب" },
        { status: 400 }
      )
    }

    const program = await prisma.programs.update({
      where: { id },
      data: updateData,
    })

    revalidatePath("/")
    revalidatePath("/programs")
    revalidatePath("/en/programs")
    revalidatePath(`/${program.slug}`)
    revalidatePath(`/en/${program.slug}`)
    revalidatePath("/dashboard/player")

    return NextResponse.json(program)
  } catch (error) {
    console.error("Failed to update program:", error)
    return NextResponse.json(
      { message: "فشل تحديث البرنامج" },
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
      return NextResponse.json(
        { message: "معرف البرنامج مطلوب" },
        { status: 400 }
      )
    }

    await prisma.programs.update({
      where: { id },
      data: { isActive: false },
    })

    revalidatePath("/")
    revalidatePath("/programs")
    revalidatePath("/en/programs")

    return NextResponse.json({ message: "تم حذف البرنامج" })
  } catch (error) {
    console.error("Failed to delete program:", error)
    return NextResponse.json(
      { message: "فشل حذف البرنامج" },
      { status: 500 }
    )
  }
}
