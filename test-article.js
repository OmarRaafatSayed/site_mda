const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    // Check if article exists
    const article = await prisma.news_articles.findUnique({
      where: { id: 'cmxq9u0yb0000r5f8dx9c8w6y' }
    });

    if (article) {
      console.log('✅ Article found:', article.titleAr);
      console.log('   Category:', article.category);
      console.log('   Active:', article.isActive);
    } else {
      console.log('❌ Article not found, creating...');
      
      const newArticle = await prisma.news_articles.create({
        data: {
          id: 'cmxq9u0yb0000r5f8dx9c8w6y',
          titleAr: 'مقال تجريبي - أخبار أكاديمية مهاب الدسوقي',
          titleEn: 'Test Article - MDA Academy News',
          contentAr: `هذا مقال تجريبي من أكاديمية مهاب الدسوقي لكرة القدم.

تهدف الأكاديمية إلى تطوير المواهب الشابة وتقديم أفضل البرامج التدريبية في مصر.

نعمل على بناء جيل جديد من اللاعبين المحترفين من خلال:
- برامج تدريبية متقدمة
- فريق طبي متكامل
- متابعة شخصية لكل لاعب
- بيئة تدريبية احترافية

انضم إلينا اليوم وكن جزءاً من المستقبل!`,
          contentEn: 'This is a test article from MDA Football Academy. We aim to develop young talents and provide the best training programs in Egypt.',
          imageUrl: '/wp/wp-content/uploads/2021/06/blog02-640x364.jpg',
          category: 'news',
          isActive: true
        }
      });
      
      console.log('✅ Created article:', newArticle.id);
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
