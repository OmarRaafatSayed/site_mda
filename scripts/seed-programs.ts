import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 بدء إضافة البرامج الافتراضية...')

  // حذف البرامج الموجودة (للتشغيل المتعدد)
  await prisma.programs.deleteMany({})
  console.log('🗑️  تم حذف البرامج القديمة')

  const programs = [
    {
      slug: 'monthly-subscription',
      titleAr: 'اشتراك شهري',
      titleEn: 'Monthly Subscription',
      descriptionAr: 'برنامج تدريبي شامل لمدة شهر كامل مع متابعة فردية ومدربين محترفين',
      descriptionEn: 'Complete training program for one month with individual follow-up and professional coaches',
      price: 500,
      durationWeeks: 4,
      sessionsPerWeek: 5,
      totalSessions: 20,
      category: 'core',
      features: JSON.stringify([
        'تدريب يومي متخصص',
        'متابعة فردية',
        'استخدام المرافق',
        'تقييم شهري'
      ]),
      isActive: true,
      order: 1,
      icon: 'Trophy',
      imageUrl: null
    },
    {
      slug: 'quarterly-subscription',
      titleAr: 'اشتراك ربع سنوي',
      titleEn: 'Quarterly Subscription',
      descriptionAr: 'برنامج تدريبي متكامل لمدة 3 أشهر مع طقم تدريب ومتابعة طبية دورية',
      descriptionEn: 'Complete training program for 3 months with training kit and regular medical follow-up',
      price: 1350,
      durationWeeks: 12,
      sessionsPerWeek: 5,
      totalSessions: 60,
      category: 'pro',
      features: JSON.stringify([
        'تدريب يومي متخصص',
        'طقم تدريب كامل',
        'متابعة طبية دورية',
        'مواصلات متاحة',
        'خصم 10%'
      ]),
      isActive: true,
      order: 2,
      icon: 'Award',
      imageUrl: null
    },
    {
      slug: 'annual-subscription',
      titleAr: 'اشتراك سنوي',
      titleEn: 'Annual Subscription',
      descriptionAr: 'برنامج تدريبي سنوي شامل مع جميع المزايا والخدمات المتكاملة',
      descriptionEn: 'Complete annual training program with all benefits and integrated services',
      price: 4800,
      durationWeeks: 52,
      sessionsPerWeek: 5,
      totalSessions: 260,
      category: 'elite',
      features: JSON.stringify([
        'جميع المزايا السابقة',
        'طقم كامل (تدريب + مباريات)',
        'متابعة طبية شاملة',
        'مواصلات مضمونة',
        'أولوية التسجيل',
        'خصم 20%'
      ]),
      isActive: true,
      order: 3,
      icon: 'Medal',
      imageUrl: null
    }
  ]

  for (const program of programs) {
    const created = await prisma.programs.upsert({
      where: { slug: program.slug },
      update: program,
      create: program,
    })
    console.log(`✅ تم إضافة: ${created.titleAr}`)
  }

  console.log('🎉 تم إضافة جميع البرامج بنجاح!')
}

main()
  .catch((e) => {
    console.error('❌ خطأ:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
