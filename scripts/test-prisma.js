import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const user = await prisma.user.create({
    data: { email: "rick@example.com", name: "Rick" },
  })
  console.log("User created:", user)

  const allUsers = await prisma.user.findMany()
  console.log("All users:", allUsers)
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect())
