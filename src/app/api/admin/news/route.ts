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
    const category = searchParams.get("category") // "news" or "magazine"

    const articles = await prisma.news_articles.findMany({
      where: category ? { category } : {},
      orderBy: { publishedAt: "desc" },
    })

    return NextResponse.json(articles)
  } catch (error) {
    console.error("Error fetching news:", error)
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session || session.user.accountType !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const {
      titleAr,
      titleEn,
      slug,
      excerptAr,
      excerptEn,
      contentAr,
      contentEn,
      imageUrl,
      category,
      tags,
      author,
      authorRole,
      authorImage,
      isFeatured,
      readTime,
      seoTitle,
      seoDescription,
    } = body

    if (!titleAr || !contentAr) {
      return NextResponse.json(
        { error: "Title and content (Arabic) are required" },
        { status: 400 }
      )
    }

    // Generate slug from title if not provided
    const finalSlug = slug || titleAr.toLowerCase().replace(/[\s\W-]+/g, "-").replace(/^-+|-+$/g, "")

    const article = await prisma.news_articles.create({
      data: {
        id: `art_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        titleAr,
        titleEn: titleEn || null,
        slug: finalSlug,
        excerptAr: excerptAr || "",
        excerptEn: excerptEn || null,
        contentAr,
        contentEn: contentEn || null,
        imageUrl: imageUrl || null,
        category: category || "news",
        tags: tags || [],
        author: author || "فريق التحرير",
        authorRole: authorRole || "محرر",
        authorImage: authorImage || null,
        isFeatured: isFeatured || false,
        isActive: true,
        readTime: readTime || 5,
        seoTitle: seoTitle || null,
        seoDescription: seoDescription || null,
        updatedAt: new Date(),
      },
    })

    // Revalidate paths
    try {
      const { revalidatePath } = await import("next/cache")
      revalidatePath("/magazine")
      revalidatePath(`/magazine/${finalSlug}`)
    } catch (e) {
      console.error("Revalidation error:", e)
    }

    return NextResponse.json(article, { status: 201 })
  } catch (error) {
    console.error("Error creating article:", error)
    return NextResponse.json({ error: "Failed to create article" }, { status: 500 })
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
      return NextResponse.json({ error: "Article ID is required" }, { status: 400 })
    }

    // Update updatedAt timestamp
    const updateData = {
      ...data,
      updatedAt: new Date(),
    }

    const article = await prisma.news_articles.update({
      where: { id },
      data: updateData,
    })

    // Revalidate paths
    try {
      const { revalidatePath } = await import("next/cache")
      revalidatePath("/magazine")
      revalidatePath(`/magazine/${article.slug}`)
    } catch (e) {
      console.error("Revalidation error:", e)
    }

    return NextResponse.json(article)
  } catch (error) {
    console.error("Error updating article:", error)
    return NextResponse.json({ error: "Failed to update article" }, { status: 500 })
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
      return NextResponse.json({ error: "Article ID is required" }, { status: 400 })
    }

    await prisma.news_articles.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting article:", error)
    return NextResponse.json({ error: "Failed to delete article" }, { status: 500 })
  }
}
