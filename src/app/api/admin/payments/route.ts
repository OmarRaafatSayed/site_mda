import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth-helpers"

export async function GET() {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const gateways = await prisma.payment_gateways.findMany({
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(gateways)
  } catch (error) {
    console.error("Error fetching payment gateways:", error)
    return NextResponse.json({ error: "Failed to fetch payment gateways" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const body = await req.json()
    const { name, label, apiKey, secretKey, merchantId } = body

    if (!name || !label) {
      return NextResponse.json({ error: "Name and label are required" }, { status: 400 })
    }

    const gateway = await prisma.payment_gateways.create({
      data: {
        name,
        label,
        apiKey: apiKey || null,
        secretKey: secretKey || null,
        merchantId: merchantId || null,
        enabled: false,
        isTestMode: true,
      },
    })

    return NextResponse.json(gateway, { status: 201 })
  } catch (error) {
    console.error("Error creating payment gateway:", error)
    return NextResponse.json({ error: "Failed to create payment gateway" }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const body = await req.json()
    const { id, ...data } = body

    if (!id) {
      return NextResponse.json({ error: "Gateway ID is required" }, { status: 400 })
    }

    // If enabling this gateway, disable all others
    if (data.enabled === true) {
      await prisma.payment_gateways.updateMany({
        where: { id: { not: id } },
        data: { enabled: false },
      })
    }

    const gateway = await prisma.payment_gateways.update({
      where: { id },
      data,
    })

    return NextResponse.json(gateway)
  } catch (error) {
    console.error("Error updating payment gateway:", error)
    return NextResponse.json({ error: "Failed to update payment gateway" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { error } = await requireAdmin()
    if (error) return error

    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Gateway ID is required" }, { status: 400 })
    }

    await prisma.payment_gateways.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting payment gateway:", error)
    return NextResponse.json({ error: "Failed to delete payment gateway" }, { status: 500 })
  }
}
