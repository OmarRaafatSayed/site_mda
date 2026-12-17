import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();

    if (!session || session.user.accountType !== "ADMIN") {
      return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
    }

    // Fetch real statistics
    const [usersCount, programsCount, articlesCount] = await Promise.all([
      prisma.users.count(),
      prisma.programs.count({ where: { isActive: true } }),
      prisma.news_articles.count({ where: { isActive: true } }),
    ]);

    return NextResponse.json({
      users: usersCount,
      programs: programsCount,
      articles: articlesCount,
      visits: 3421, // This would come from analytics in production
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json({ error: "حدث خطأ" }, { status: 500 });
  }
}
