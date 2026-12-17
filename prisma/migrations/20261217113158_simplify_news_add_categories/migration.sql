-- Remove unused columns from news_articles
ALTER TABLE "news_articles" DROP COLUMN IF EXISTS "titleEn";
ALTER TABLE "news_articles" DROP COLUMN IF EXISTS "excerptEn";
ALTER TABLE "news_articles" DROP COLUMN IF EXISTS "contentEn";
ALTER TABLE "news_articles" DROP COLUMN IF EXISTS "author";
ALTER TABLE "news_articles" DROP COLUMN IF EXISTS "authorRole";
ALTER TABLE "news_articles" DROP COLUMN IF EXISTS "authorImage";

-- CreateTable: categories
CREATE TABLE IF NOT EXISTS "categories" (
    "id" TEXT NOT NULL,
    "nameAr" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "categories_slug_key" ON "categories"("slug");

-- Insert default categories
INSERT INTO "categories" ("id", "nameAr", "slug", "order", "isActive", "updatedAt")
VALUES 
    ('cat_default_1', 'أخبار', 'news', 0, true, CURRENT_TIMESTAMP),
    ('cat_default_2', 'مقالات', 'magazine', 1, true, CURRENT_TIMESTAMP),
    ('cat_default_3', 'تدريب', 'training', 2, true, CURRENT_TIMESTAMP),
    ('cat_default_4', 'تغذية', 'nutrition', 3, true, CURRENT_TIMESTAMP),
    ('cat_default_5', 'صحة', 'health', 4, true, CURRENT_TIMESTAMP),
    ('cat_default_6', 'بطولات', 'tournaments', 5, true, CURRENT_TIMESTAMP),
    ('cat_default_7', 'مقابلات', 'interviews', 6, true, CURRENT_TIMESTAMP)
ON CONFLICT (id) DO NOTHING;
