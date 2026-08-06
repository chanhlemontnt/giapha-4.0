import { PrismaClient } from '@/generated/prisma/client'

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

// Khởi tạo Prisma thuần túy, tự động đọc biến DATABASE_URL trên Vercel
export const prisma: PrismaClient =
    globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma
}