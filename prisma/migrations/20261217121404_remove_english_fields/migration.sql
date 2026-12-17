-- Remove English columns from programs table
ALTER TABLE "programs" DROP COLUMN IF EXISTS "titleEn";
ALTER TABLE "programs" DROP COLUMN IF EXISTS "descEn";

-- Remove English columns from team_members table
ALTER TABLE "team_members" DROP COLUMN IF EXISTS "nameEn";
ALTER TABLE "team_members" DROP COLUMN IF EXISTS "titleEn";
