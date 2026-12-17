import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@mda.com';
  const password = 'admin123';
  
  // Check if admin already exists
  const existing = await prisma.users.findUnique({
    where: { email }
  });

  if (existing) {
    console.log('Admin user already exists:', email);
    return;
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, 10);

  // Create admin user
  const user = await prisma.users.create({
    data: {
      email,
      passwordHash,
      accountType: 'ADMIN',
      fullName: 'Admin User',
      phone: '+201234567890',
      adminProfile: {
        create: {
          role: 'admin'
        }
      }
    }
  });

  console.log('✅ Admin user created successfully!');
  console.log('Email:', email);
  console.log('Password:', password);
  console.log('User ID:', user.id);
}

main()
  .catch((e) => {
    console.error('❌ Error creating admin user:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
