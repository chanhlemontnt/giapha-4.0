import { PrismaClient } from '@/generated/prisma/client'

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

// Khởi tạo PrismaClient trực tiếp, tự nạp biến môi trường DATABASE_URL từ Vercel
export const prisma: PrismaClient =
    globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma
}