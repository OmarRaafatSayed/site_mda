import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { requireAdmin } from "@/lib/auth-helpers"
import crypto from "crypto"

const ENCRYPTION_KEY = process.env.GATEWAY_ENCRYPTION_KEY || "your-32-char-secret-key-here!!"
const ALGORITHM = "aes-256-cbc"

function encrypt(text: string): string {
  if (!text) return ""
  const iv = crypto.randomBytes(16)
  const cipher = crypto.createCipheriv(
    ALGORITHM,
    Buffer.from(ENCRYPTION_KEY.padEnd(32, "0").slice(0, 32)),
    iv
  )
  let encrypted = cipher.update(text, "utf8", "hex")
  encrypted += cipher.final("hex")
  return iv.toString("hex") + ":" + encrypted
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const { id } = await context.params
    const body = await request.json()

    const updateData: any = {
      enabled: body.enabled,
      isTestMode: body.isTestMode,
      label: body.label,
      merchantId: body.merchantId,
    }

    if (body.apiKey && !body.apiKey.startsWith("****")) {
      updateData.apiKey = encrypt(body.apiKey)
    }
    if (body.secretKey && !body.secretKey.startsWith("****")) {
      updateData.secretKey = encrypt(body.secretKey)
    }

    await prisma.payment_gateways.update({
      where: { id },
      data: updateData,
    })

    revalidatePath("/programs")
    revalidatePath("/en/programs")

    return NextResponse.json({ message: "تم الحفظ" })
  } catch (error) {
    console.error("Failed to update gateway:", error)
    return NextResponse.json(
      { message: "فشل تحديث البوابة" },
      { status: 500 }
    )
  }
}
