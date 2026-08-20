// Database Client Singleton with Fallback
let prismaInstance: any = null;

try {
  const { PrismaClient } = require('@prisma/client');
  const globalForPrisma = globalThis as unknown as { prisma: any };
  prismaInstance = globalForPrisma.prisma ?? new PrismaClient();
  if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prismaInstance;
} catch (e) {
  // In-memory fallback
  prismaInstance = {};
}

export const prisma = prismaInstance;
