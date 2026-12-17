import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const session = await auth()
    if (!session || session.user.accountType !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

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
    const session = await auth()
    if (!session || session.user.accountType !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { name, apiKey, secretKey, webhookUrl, config } = body

    if (!name) {
      return NextResponse.json({ error: "Gateway name is required" }, { status: 400 })
    }

    const gateway = await prisma.payment_gateways.create({
      data: {
        name,
        apiKey: apiKey || null,
        secretKey: secretKey || null,
        webhookUrl: webhookUrl || null,
        config: config || null,
        isActive: false,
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
    const session = await auth()
    if (!session || session.user.accountType !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { id, ...data } = body

    if (!id) {
      return NextResponse.json({ error: "Gateway ID is required" }, { status: 400 })
    }

    // If activating this gateway, deactivate all others
    if (data.isActive === true) {
      await prisma.payment_gateways.updateMany({
        where: { id: { not: id } },
        data: { isActive: false },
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
    const session = await auth()
    if (!session || session.user.accountType !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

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
