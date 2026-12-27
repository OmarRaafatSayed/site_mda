const { PrismaClient } = require('@prisma/client')
const crypto = require('crypto')

const prisma = new PrismaClient()

function generateSlug(titleAr) {
  return titleAr
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\u0600-\u06FF-]/g, '')
    .substring(0, 50)
}

const sampleArticles = [
  {
    id: crypto.randomBytes(16).toString('hex'),
    titleAr: "افتتاح موسم تدريبي جديد في أكاديمية مهاب الدسوقي",
    slug: "new-training-season-2024",
    excerptAr: "نعلن بكل فخر عن انطلاق الموسم التدريبي الجديد",
    contentAr: "نعلن بكل فخر عن انطلاق الموسم التدريبي الجديد في أكاديمية مهاب الدسوقي لكرة القدم. يأتي هذا الموسم محملاً بالعديد من البرامج التدريبية المتطورة والمدربين المحترفين الذين سيعملون على تطوير مهارات اللاعبين الشباب. نحن ملتزمون بتقديم أفضل تجربة تدريبية لأبنائنا ومساعدتهم على تحقيق أحلامهم في عالم كرة القدم.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    tags: JSON.stringify(["training", "academy", "season"]),
    isActive: true,
    updatedAt: new Date(),
  },
  {
    id: crypto.randomBytes(16).toString('hex'),
    titleAr: "فوز فريق الأكاديمية في البطولة المحلية",
    slug: "academy-team-championship-win",
    excerptAr: "حقق فريق أكاديمية مهاب الدسوقي فوزاً مستحقاً",
    contentAr: "حقق فريق أكاديمية مهاب الدسوقي فوزاً مستحقاً في البطولة المحلية لكرة القدم للناشئين تحت 14 عاماً. أظهر اللاعبون مستوى رائعاً من المهارة والانضباط طوال البطولة، وهو ما يعكس جودة التدريب الذي يتلقونه في الأكاديمية. نهنئ جميع اللاعبين والمدربين على هذا الإنجاز الكبير.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    tags: JSON.stringify(["championship", "victory", "u14"]),
    isActive: true,
    updatedAt: new Date(),
  },
  {
    id: crypto.randomBytes(16).toString('hex'),
    titleAr: "ورشة عمل حول بناء شخصية اللاعب المحترف",
    slug: "player-character-workshop",
    excerptAr: "نظمت الأكاديمية ورشة عمل شاملة",
    contentAr: "نظمت الأكاديمية ورشة عمل شاملة حول أهمية بناء الشخصية الرياضية للاعب المحترف. تناولت الورشة مواضيع مثل الانضباط، الالتزام، العمل الجماعي، والقيادة. شارك في الورشة نخبة من المدربين وخبراء علم النفس الرياضي، وحضرها أكثر من 100 لاعب وولي أمر.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    tags: JSON.stringify(["workshop", "character", "development"]),
    isActive: true,
    updatedAt: new Date(),
  },
  {
    id: crypto.randomBytes(16).toString('hex'),
    titleAr: "تعاون جديد مع أندية أوروبية محترفة",
    slug: "european-clubs-partnership",
    excerptAr: "أعلنت أكاديمية مهاب الدسوقي عن توقيع اتفاقية تعاون",
    contentAr: "أعلنت أكاديمية مهاب الدسوقي عن توقيع اتفاقية تعاون مع عدة أندية أوروبية محترفة لتبادل الخبرات وتوفير فرص للاعبين المتميزين للتدريب والمشاركة في معسكرات تدريبية دولية. هذا التعاون يفتح آفاقاً جديدة أمام لاعبينا للاحتكاك بمستويات عالمية.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    tags: JSON.stringify(["partnership", "europe", "international"]),
    isActive: true,
    updatedAt: new Date(),
  },
  {
    id: crypto.randomBytes(16).toString('hex'),
    titleAr: "برنامج REX FC PRO: نقلة نوعية في التدريب",
    slug: "rex-fc-pro-program",
    excerptAr: "يقدم برنامج REX FC PRO منهجية تدريبية متطورة",
    contentAr: "يقدم برنامج REX FC PRO منهجية تدريبية متطورة تجمع بين العلم الحديث والخبرة العملية. البرنامج مصمم خصيصاً للاعبين الذين يطمحون للوصول إلى المستوى الاحترافي، ويشمل تدريبات مكثفة، متابعة فردية، وخطط تطوير شخصية لكل لاعب.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    tags: JSON.stringify(["rex-fc-pro", "advanced", "methodology"]),
    isActive: true,
    updatedAt: new Date(),
  },
  {
    id: crypto.randomBytes(16).toString('hex'),
    titleAr: "أهمية التعافي والتأهيل في الرياضة",
    slug: "recovery-rehabilitation-importance",
    excerptAr: "يولي فريقنا الطبي اهتماماً خاصاً لبرامج التعافي",
    contentAr: "يولي فريقنا الطبي اهتماماً خاصاً لبرامج التعافي والتأهيل. نؤمن بأن الوقاية خير من العلاج، لذلك نوفر برامج تأهيل متكاملة تساعد اللاعبين على تجنب الإصابات والعودة بقوة بعد أي إصابة محتملة.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    tags: JSON.stringify(["recovery", "rehabilitation", "medical"]),
    isActive: true,
    updatedAt: new Date(),
  },
];

async function seedArticles() {
  console.log('🌱 Seeding articles...');

  // Wipe existing articles for idempotency
  await prisma.news_articles.deleteMany({})
  console.log('🗑️  Cleared existing articles')

  for (const article of sampleArticles) {
    const created = await prisma.news_articles.create({
      data: article,
    });
    console.log(`✅ Created article: ${created.titleAr}`);
  }

  console.log('✨ Seeding completed!');
  await prisma.$disconnect();
}

seedArticles().catch((error) => {
  console.error('❌ Error seeding articles:', error);
  process.exit(1);
});
