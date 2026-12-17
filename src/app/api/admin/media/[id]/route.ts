import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { unlink } from "fs/promises"
import { join } from "path"
import { requireAdmin } from "@/lib/auth-helpers"

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const { id } = await context.params

    const asset = await prisma.media_assets.findUnique({
      where: { id },
    })

    if (!asset) {
      return NextResponse.json({ message: "الملف غير موجود" }, { status: 404 })
    }

    try {
      const filepath = join(process.cwd(), "public", asset.url)
      await unlink(filepath)
    } catch (error) {
      console.error("Failed to delete file from disk:", error)
    }

    await prisma.media_assets.delete({
      where: { id },
    })

    return NextResponse.json({ message: "تم حذف الملف" })
  } catch (error) {
    console.error("Failed to delete media:", error)
    return NextResponse.json(
      { message: "فشل حذف الملف" },
      { status: 500 }
    )
  }
}
