import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const email = process.env.ADMIN_EMAIL || 'admin@csvertex.com'
  const rawPassword = process.env.ADMIN_PASSWORD
  if (!rawPassword) {
    throw new Error('ADMIN_PASSWORD environment variable is required to seed admin.')
  }
  const password = await bcrypt.hash(rawPassword, 10)

  await prisma.admin.upsert({
    where: { email },
    update: { password, role: 'Super Admin' },
    create: { email, password, role: 'Super Admin' },
  })

  console.log('Default Admin user seeded successfully.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
