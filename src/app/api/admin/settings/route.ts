import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

import { requireAdmin } from "@/lib/auth-helpers"

export async function GET(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    let settings = await prisma.site_settings.findUnique({
      where: { id: "default" },
    })

    // Create default settings if not exists
    if (!settings) {
      settings = await prisma.site_settings.create({
        data: {
          id: "default",
          primaryColor: "#2d8a4e",
          accentColor: "#a5fe3d",
          darkColor: "#0C0C0F",
          lightBg: "#FAFAFA",
          showNewsletter: true,
          showPartners: false,
          maintenanceMode: false,
        },
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error("Failed to fetch settings:", error)
    return NextResponse.json(
      { message: "فشل تحميل الإعدادات" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const body = await request.json()

    const settings = await prisma.site_settings.upsert({
      where: { id: "default" },
      update: body,
      create: {
        id: "default",
        ...body,
      },
    })

    // Revalidate all pages to apply new settings
    revalidatePath("/", "layout")

    return NextResponse.json(settings)
  } catch (error) {
    console.error("Failed to update settings:", error)
    return NextResponse.json(
      { message: "فشل حفظ الإعدادات" },
      { status: 500 }
    )
  }
}
