-- AlterTable: Add new fields to news_articles
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "slug" TEXT;
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "excerptAr" TEXT NOT NULL DEFAULT '';
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "excerptEn" TEXT;
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "tags" TEXT[] DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "author" TEXT NOT NULL DEFAULT 'فريق التحرير';
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "authorRole" TEXT DEFAULT 'محرر';
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "authorImage" TEXT;
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "isFeatured" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "readTime" INTEGER NOT NULL DEFAULT 5;
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "seoTitle" TEXT;
ALTER TABLE "news_articles" ADD COLUMN IF NOT EXISTS "seoDescription" TEXT;

-- Update existing rows to have slugs if they don't have one
UPDATE "news_articles" 
SET "slug" = "id" 
WHERE "slug" IS NULL;

-- CreateIndex: Create unique constraint on slug
CREATE UNIQUE INDEX IF NOT EXISTS "news_articles_slug_key" ON "news_articles"("slug");
