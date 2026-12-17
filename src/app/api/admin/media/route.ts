import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session || session.user.accountType !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const fileType = searchParams.get("fileType")
    const category = searchParams.get("category")

    const where: any = {}
    if (fileType) where.fileType = fileType
    if (category) where.category = category

    const assets = await prisma.media_assets.findMany({
      where,
      orderBy: { uploadedAt: "desc" },
    })

    return NextResponse.json(assets)
  } catch (error) {
    console.error("Error fetching media:", error)
    return NextResponse.json({ error: "Failed to fetch media" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session || session.user.accountType !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { fileName, fileUrl, fileType, fileSize, altText, category } = body

    if (!fileName || !fileUrl || !fileType) {
      return NextResponse.json(
        { error: "File name, URL and type are required" },
        { status: 400 }
      )
    }

    const asset = await prisma.media_assets.create({
      data: {
        fileName,
        fileUrl,
        fileType,
        fileSize: fileSize || null,
        altText: altText || null,
        category: category || null,
      },
    })

    return NextResponse.json(asset, { status: 201 })
  } catch (error) {
    console.error("Error creating media:", error)
    return NextResponse.json({ error: "Failed to create media" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await auth()
    if (!session || session.user.accountType !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Asset ID is required" }, { status: 400 })
    }

    await prisma.media_assets.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting media:", error)
    return NextResponse.json({ error: "Failed to delete media" }, { status: 500 })
  }
}
