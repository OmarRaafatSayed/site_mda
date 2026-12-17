const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkColumns() {
  try {
    const cols = await prisma.$queryRaw`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'news_articles' 
      ORDER BY ordinal_position
    `;
    
    console.log('Actual database columns for news_articles:');
    cols.forEach(c => console.log('  -', c.column_name));
  } catch (e) {
    console.error('Error:', e.message);
  } finally {
    await prisma.$disconnect();
  }
}

checkColumns();
