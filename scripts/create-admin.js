const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function createAdmin() {
  try {
    // Check if admin already exists
    const existing = await prisma.user.findUnique({
      where: { email: 'admin@mda.com' }
    })

    if (existing) {
      console.log('✅ Admin already exists: admin@mda.com')
      console.log('Password: admin123')
      return
    }

    // Create admin user
    const passwordHash = await bcrypt.hash('admin123', 10)
    
    const admin = await prisma.user.create({
      data: {
        email: 'admin@mda.com',
        passwordHash,
        accountType: 'ADMIN',
        fullName: 'مهاب الدسوقي',
        phone: '+20 123 456 7890',
        adminProfile: {
          create: {
            role: 'admin'
          }
        }
      }
    })

    console.log('✅ Admin created successfully!')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('Email:    admin@mda.com')
    console.log('Password: admin123')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('\nAccess the admin dashboard at:')
    console.log('http://localhost:3000/login')
    console.log('\nThen navigate to:')
    console.log('http://localhost:3000/admin')
  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

createAdmin()
