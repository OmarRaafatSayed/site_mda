const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const sampleArticles = [
  {
    titleAr: "افتتاح موسم تدريبي جديد في أكاديمية مهاب الدسوقي",
    titleEn: "New Training Season Opens at Mohab El Desouki Academy",
    contentAr: "نعلن بكل فخر عن انطلاق الموسم التدريبي الجديد في أكاديمية مهاب الدسوقي لكرة القدم. يأتي هذا الموسم محملاً بالعديد من البرامج التدريبية المتطورة والمدربين المحترفين الذين سيعملون على تطوير مهارات اللاعبين الشباب. نحن ملتزمون بتقديم أفضل تجربة تدريبية لأبنائنا ومساعدتهم على تحقيق أحلامهم في عالم كرة القدم.",
    contentEn: "We proudly announce the launch of the new training season at Mohab El Desouki Football Academy. This season brings many advanced training programs and professional coaches.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    isActive: true,
  },
  {
    titleAr: "فوز فريق الأكاديمية في البطولة المحلية",
    titleEn: "Academy Team Wins Local Championship",
    contentAr: "حقق فريق أكاديمية مهاب الدسوقي فوزاً مستحقاً في البطولة المحلية لكرة القدم للناشئين تحت 14 عاماً. أظهر اللاعبون مستوى رائعاً من المهارة والانضباط طوال البطولة، وهو ما يعكس جودة التدريب الذي يتلقونه في الأكاديمية. نهنئ جميع اللاعبين والمدربين على هذا الإنجاز الكبير.",
    contentEn: "The Mohab El Desouki Academy team achieved a well-deserved victory in the local youth football championship under 14 years.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    isActive: true,
  },
  {
    titleAr: "ورشة عمل حول بناء شخصية اللاعب المحترف",
    titleEn: "Workshop on Building Professional Player Character",
    contentAr: "نظمت الأكاديمية ورشة عمل شاملة حول أهمية بناء الشخصية الرياضية للاعب المحترف. تناولت الورشة مواضيع مثل الانضباط، الالتزام، العمل الجماعي، والقيادة. شارك في الورشة نخبة من المدربين وخبراء علم النفس الرياضي، وحضرها أكثر من 100 لاعب وولي أمر.",
    contentEn: "The Academy organized a comprehensive workshop on the importance of building the sporting character of a professional player.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    isActive: true,
  },
  {
    titleAr: "تعاون جديد مع أندية أوروبية محترفة",
    titleEn: "New Collaboration with Professional European Clubs",
    contentAr: "أعلنت أكاديمية مهاب الدسوقي عن توقيع اتفاقية تعاون مع عدة أندية أوروبية محترفة لتبادل الخبرات وتوفير فرص للاعبين المتميزين للتدريب والمشاركة في معسكرات تدريبية دولية. هذا التعاون يفتح آفاقاً جديدة أمام لاعبينا للاحتكاك بمستويات عالمية.",
    contentEn: "Mohab El Desouki Academy announces signing a cooperation agreement with several professional European clubs.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    isActive: true,
  },
  {
    titleAr: "برنامج REX FC PRO: نقلة نوعية في التدريب",
    titleEn: "REX FC PRO Program: A Quantum Leap in Training",
    contentAr: "يقدم برنامج REX FC PRO منهجية تدريبية متطورة تجمع بين العلم الحديث والخبرة العملية. البرنامج مصمم خصيصاً للاعبين الذين يطمحون للوصول إلى المستوى الاحترافي، ويشمل تدريبات مكثفة، متابعة فردية، وخطط تطوير شخصية لكل لاعب.",
    contentEn: "The REX FC PRO program offers an advanced training methodology that combines modern science with practical experience.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    isActive: true,
  },
  {
    titleAr: "أهمية التعافي والتأهيل في الرياضة",
    titleEn: "The Importance of Recovery and Rehabilitation in Sports",
    contentAr: "يولي فريقنا الطبي اهتماماً خاصاً لبرامج التعافي والتأهيل. نؤمن بأن الوقاية خير من العلاج، لذلك نوفر برامج تأهيل متكاملة تساعد اللاعبين على تجنب الإصابات والعودة بقوة بعد أي إصابة محتملة.",
    contentEn: "Our medical team pays special attention to recovery and rehabilitation programs.",
    imageUrl: "/wp/wp-content/uploads/2021/06/blog02-640x364.jpg",
    isActive: true,
  },
];

async function seedArticles() {
  console.log('🌱 Seeding articles...');

  for (const article of sampleArticles) {
    const created = await prisma.newsArticle.create({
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
