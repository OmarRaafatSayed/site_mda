import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { writeFile, mkdir } from "fs/promises"
import { join } from "path"
import { existsSync } from "fs"

import { requireAdmin } from "@/lib/auth-helpers"

export async function GET(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const { searchParams } = new URL(request.url)
    const folder = searchParams.get("folder")
    const q = searchParams.get("q")

    const where: any = {}
    if (folder) where.folder = folder
    if (q) where.filename = { contains: q, mode: "insensitive" }

    const assets = await prisma.media_assets.findMany({
      where,
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(assets)
  } catch (error) {
    console.error("Failed to fetch media:", error)
    return NextResponse.json(
      { message: "فشل تحميل الوسائط" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const formData = await request.formData()
    const file = formData.get("file") as File
    const folder = (formData.get("folder") as string) || "general"

    if (!file) {
      return NextResponse.json({ message: "لم يتم اختيار ملف" }, { status: 400 })
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { message: "حجم الملف يجب أن يكون أقل من 10MB" },
        { status: 400 }
      )
    }

    // Validate file type
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
      "video/mp4",
      "video/webm",
      "application/pdf",
    ]
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { message: "نوع الملف غير مدعوم" },
        { status: 400 }
      )
    }

    // Generate unique filename
    const timestamp = Date.now()
    const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_")
    const filename = `${timestamp}_${originalName}`

    // Create upload directory
    const uploadDir = join(process.cwd(), "public", "uploads", folder)
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true })
    }

    // Save file
    const buffer = Buffer.from(await file.arrayBuffer())
    const filepath = join(uploadDir, filename)
    await writeFile(filepath, buffer)

    // Save to database
    const url = `/uploads/${folder}/${filename}`
    const asset = await prisma.media_assets.create({
      data: {
        filename: originalName,
        url,
        type: file.type,
        size: file.size,
        folder,
      },
    })

    return NextResponse.json(asset)
  } catch (error) {
    console.error("Failed to upload media:", error)
    return NextResponse.json(
      { message: "فشل رفع الملف" },
      { status: 500 }
    )
  }
}
