import { PrismaClient } from '@prisma/client'

async function main() {
  const prisma = new PrismaClient()
  try {
    const orders = await prisma.order.findFirst()
    console.log('Columns in Order:', Object.keys(orders || {}))
  } catch (e: any) {
    console.error('DB Error:', e.message)
  } finally {
    await prisma.$disconnect()
  }
}

main()
