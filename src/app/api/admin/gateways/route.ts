import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

import { requireAdmin } from "@/lib/auth-helpers"
import crypto from "crypto"

// Simple encryption/decryption (you should use a more secure method in production)
const ENCRYPTION_KEY = process.env.GATEWAY_ENCRYPTION_KEY || "your-32-char-secret-key-here!!"
const ALGORITHM = "aes-256-cbc"

function encrypt(text: string): string {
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

function decrypt(text: string): string {
  const parts = text.split(":")
  const iv = Buffer.from(parts[0], "hex")
  const encryptedText = parts[1]
  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    Buffer.from(ENCRYPTION_KEY.padEnd(32, "0").slice(0, 32)),
    iv
  )
  let decrypted = decipher.update(encryptedText, "hex", "utf8")
  decrypted += decipher.final("utf8")
  return decrypted
}

function maskKey(key: string | null): string | null {
  if (!key) return null
  if (key.length <= 8) return "****"
  return "****" + key.slice(-4)
}

export async function GET(request: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    let gateways = await prisma.payment_gateways.findMany({
      orderBy: { name: "asc" },
    })

    // If no gateways exist, create default ones
    if (gateways.length === 0) {
      await prisma.payment_gateways.createMany({
        data: [
          {
            name: "fawry",
            label: "فوري",
            enabled: false,
            isTestMode: true,
          },
          {
            name: "paymob",
            label: "باي موب",
            enabled: false,
            isTestMode: true,
          },
          {
            name: "vodafone",
            label: "فودافون كاش",
            enabled: false,
            isTestMode: true,
          },
        ],
      })

      gateways = await prisma.payment_gateways.findMany({
        orderBy: { name: "asc" },
      })
    }

    // Mask sensitive keys before sending to client
    const maskedGateways = gateways.map((g) => ({
      ...g,
      apiKey: maskKey(g.apiKey),
      secretKey: maskKey(g.secretKey),
    }))

    return NextResponse.json(maskedGateways)
  } catch (error) {
    console.error("Failed to fetch gateways:", error)
    return NextResponse.json(
      { message: "فشل تحميل البوابات" },
      { status: 500 }
    )
  }
}
