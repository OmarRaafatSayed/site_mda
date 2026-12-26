import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('ðŸŒ± Ø¨Ø¯Ø¡ Ø¥Ø¶Ø§ÙØ© Ø§Ù„Ø¨Ø±Ø§Ù…Ø¬ Ø§Ù„Ø§ÙØªØ±Ø§Ø¶ÙŠØ©...')

  // Ø­Ø°Ù Ø§Ù„Ø¨Ø±Ø§Ù…Ø¬ Ø§Ù„Ù…ÙˆØ¬ÙˆØ¯Ø© (Ø§Ø®ØªÙŠØ§Ø±ÙŠ)
  // await prisma.programs.deleteMany({})

  const programs = [
    {
      slug: 'monthly-subscription',
      titleAr: 'Ø§Ø´ØªØ±Ø§Ùƒ Ø´Ù‡Ø±ÙŠ',
      titleEn: 'Monthly Subscription',
      descriptionAr: 'Ø¨Ø±Ù†Ø§Ù…Ø¬ ØªØ¯Ø±ÙŠØ¨ÙŠ Ø´Ø§Ù…Ù„ Ù„Ù…Ø¯Ø© Ø´Ù‡Ø± ÙƒØ§Ù…Ù„ Ù…Ø¹ Ù…ØªØ§Ø¨Ø¹Ø© ÙØ±Ø¯ÙŠØ© ÙˆÙ…Ø¯Ø±Ø¨ÙŠÙ† Ù…Ø­ØªØ±ÙÙŠÙ†',
      descriptionEn: 'Complete training program for one month with individual follow-up and professional coaches',
      price: 500,
      durationWeeks: 4,
      sessionsPerWeek: 5,
      totalSessions: 20,
      category: 'core',
      features: JSON.stringify([
        'ØªØ¯Ø±ÙŠØ¨ ÙŠÙˆÙ…ÙŠ Ù…ØªØ®ØµØµ',
        'Ù…ØªØ§Ø¨Ø¹Ø© ÙØ±Ø¯ÙŠØ©',
        'Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø§Ù„Ù…Ø±Ø§ÙÙ‚',
        'ØªÙ‚ÙŠÙŠÙ… Ø´Ù‡Ø±ÙŠ'
      ]),
      isActive: true,
      order: 1,
      icon: 'Trophy',
      imageUrl: null
    },
    {
      slug: 'quarterly-subscription',
      titleAr: 'Ø§Ø´ØªØ±Ø§Ùƒ Ø±Ø¨Ø¹ Ø³Ù†ÙˆÙŠ',
      titleEn: 'Quarterly Subscription',
      descriptionAr: 'Ø¨Ø±Ù†Ø§Ù…Ø¬ ØªØ¯Ø±ÙŠØ¨ÙŠ Ù…ØªÙƒØ§Ù…Ù„ Ù„Ù…Ø¯Ø© 3 Ø£Ø´Ù‡Ø± Ù…Ø¹ Ø·Ù‚Ù… ØªØ¯Ø±ÙŠØ¨ ÙˆÙ…ØªØ§Ø¨Ø¹Ø© Ø·Ø¨ÙŠØ© Ø¯ÙˆØ±ÙŠØ©',
      descriptionEn: 'Complete training program for 3 months with training kit and regular medical follow-up',
      price: 1350,
      durationWeeks: 12,
      sessionsPerWeek: 5,
      totalSessions: 60,
      category: 'pro',
      features: JSON.stringify([
        'ØªØ¯Ø±ÙŠØ¨ ÙŠÙˆÙ…ÙŠ Ù…ØªØ®ØµØµ',
        'Ø·Ù‚Ù… ØªØ¯Ø±ÙŠØ¨ ÙƒØ§Ù…Ù„',
        'Ù…ØªØ§Ø¨Ø¹Ø© Ø·Ø¨ÙŠØ© Ø¯ÙˆØ±ÙŠØ©',
        'Ù…ÙˆØ§ØµÙ„Ø§Øª Ù…ØªØ§Ø­Ø©',
        'Ø®ØµÙ… 10%'
      ]),
      isActive: true,
      order: 2,
      icon: 'Award',
      imageUrl: null
    },
    {
      slug: 'annual-subscription',
      titleAr: 'Ø§Ø´ØªØ±Ø§Ùƒ Ø³Ù†ÙˆÙŠ',
      titleEn: 'Annual Subscription',
      descriptionAr: 'Ø¨Ø±Ù†Ø§Ù…Ø¬ ØªØ¯Ø±ÙŠØ¨ÙŠ Ø³Ù†ÙˆÙŠ Ø´Ø§Ù…Ù„ Ù…Ø¹ Ø¬Ù…ÙŠØ¹ Ø§Ù„Ù…Ø²Ø§ÙŠØ§ ÙˆØ§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ù…ØªÙƒØ§Ù…Ù„Ø©',
      descriptionEn: 'Complete annual training program with all benefits and integrated services',
      price: 4800,
      durationWeeks: 52,
      sessionsPerWeek: 5,
      totalSessions: 260,
      category: 'elite',
      features: JSON.stringify([
        'Ø¬Ù…ÙŠØ¹ Ø§Ù„Ù…Ø²Ø§ÙŠØ§ Ø§Ù„Ø³Ø§Ø¨Ù‚Ø©',
        'Ø·Ù‚Ù… ÙƒØ§Ù…Ù„ (ØªØ¯Ø±ÙŠØ¨ + Ù…Ø¨Ø§Ø±ÙŠØ§Øª)',
        'Ù…ØªØ§Ø¨Ø¹Ø© Ø·Ø¨ÙŠØ© Ø´Ø§Ù…Ù„Ø©',
        'Ù…ÙˆØ§ØµÙ„Ø§Øª Ù…Ø¶Ù…ÙˆÙ†Ø©',
        'Ø£ÙˆÙ„ÙˆÙŠØ© Ø§Ù„ØªØ³Ø¬ÙŠÙ„',
        'Ø®ØµÙ… 20%'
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
    console.log(`âœ… ØªÙ… Ø¥Ø¶Ø§ÙØ©: ${created.titleAr}`)
  }

  console.log('ðŸŽ‰ ØªÙ… Ø¥Ø¶Ø§ÙØ© Ø¬Ù…ÙŠØ¹ Ø§Ù„Ø¨Ø±Ø§Ù…Ø¬ Ø¨Ù†Ø¬Ø§Ø­!')
}

main()
  .catch((e) => {
    console.error('âŒ Ø®Ø·Ø£:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
