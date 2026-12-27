#!/usr/bin/env node
const { PrismaClient } = require('@prisma/client')
const { execSync } = require('child_process')

const prisma = new PrismaClient()

function exec(cmd) {
  try {
    console.log(`\n▶ ${cmd}`)
    execSync(cmd, { stdio: 'inherit' })
    return true
  } catch (error) {
    console.error(`✗ Failed: ${error.message}`)
    return false
  }
}

async function main() {
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('  First-Time Database Setup')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')

  // Test DB connectivity
  try {
    await prisma.$queryRaw`SELECT 1`
    console.log('✓ Database connection: OK')
  } catch (error) {
    console.warn('⚠ Database unreachable at build time (this is OK on some hosts)')
    console.warn('  Setup will retry on next deploy when DB is available.')
    process.exit(0) // Graceful skip
  }

  // Check if already initialized
  try {
    const userCount = await prisma.users.count()
    if (userCount > 0) {
      console.log(`✓ Database already initialized (${userCount} users exist)`)
      console.log('  Skipping setup to preserve existing data.')
      process.exit(0)
    }
  } catch (error) {
    // Table might not exist yet, proceed with migrations
    console.log('⚙ Database not initialized yet')
  }

  console.log('\n🚀 Running first-time setup...\n')

  // 1. Apply migrations
  if (!exec('npx prisma migrate deploy')) {
    console.error('\n❌ Migration failed — aborting setup')
    process.exit(1)
  }

  // 2. Seed programs
  if (!exec('npm run seed:programs')) {
    console.error('\n❌ Program seeding failed — aborting setup')
    process.exit(1)
  }

  // 3. Seed articles
  if (!exec('npm run seed:articles')) {
    console.error('\n❌ Article seeding failed — aborting setup')
    process.exit(1)
  }

  // 4. Create admin user
  if (!exec('node scripts/create-admin.js')) {
    console.error('\n❌ Admin creation failed — aborting setup')
    process.exit(1)
  }

  // Verify
  const finalUserCount = await prisma.users.count()
  const programCount = await prisma.programs.count()
  const articleCount = await prisma.news_articles.count()

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('  ✅ Setup Complete')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log(`  ${finalUserCount} users`)
  console.log(`  ${programCount} programs`)
  console.log(`  ${articleCount} articles`)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')

  if (finalUserCount === 0) {
    console.error('❌ Verification failed: no users created')
    process.exit(1)
  }
}

main()
  .catch((e) => {
    console.error('\n❌ Setup failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
