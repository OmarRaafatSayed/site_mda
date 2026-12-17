import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export const revalidate = 60 // Revalidate every 60 seconds

export async function GET() {
  try {
    const programs = await prisma.programs.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
      select: {
        id: true,
        slug: true,
        titleAr: true,
        titleEn: true,
        descriptionAr: true,
        descriptionEn: true,
        price: true,
        durationWeeks: true,
        sessionsPerWeek: true,
        totalSessions: true,
        imageUrl: true,
        icon: true,
        category: true,
        features: true,
        order: true,
      },
    })

    // Convert Decimal to number for JSON serialization
    const serializedPrograms = programs.map(p => ({
      ...p,
      price: Number(p.price)
    }))

    return NextResponse.json(serializedPrograms)
  } catch (error) {
    console.error("Failed to fetch programs:", error)
    return NextResponse.json(
      { message: "فشل تحميل البرامج" },
      { status: 500 }
    )
  }
}
