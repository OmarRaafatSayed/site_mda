-- AlterTable: Widen text columns from VARCHAR(191) to TEXT/VARCHAR(1000)
-- news_articles
ALTER TABLE `news_articles` MODIFY `contentAr` TEXT NOT NULL;
ALTER TABLE `news_articles` MODIFY `excerptAr` VARCHAR(1000) NOT NULL DEFAULT '';
ALTER TABLE `news_articles` MODIFY `seoDescription` TEXT;

-- team_members
ALTER TABLE `team_members` MODIFY `bio` TEXT;

-- training_programs
ALTER TABLE `training_programs` MODIFY `description` TEXT;

-- programs (already TEXT, keeping for reference)
-- ALTER TABLE `programs` MODIFY `descriptionAr` TEXT NOT NULL;
-- ALTER TABLE `programs` MODIFY `descriptionEn` TEXT;
