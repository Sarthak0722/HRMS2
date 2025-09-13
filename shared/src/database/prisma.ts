// Prisma client - only import when needed
let prisma: any = null;

export const getPrisma = () => {
  if (!prisma) {
    try {
      const { PrismaClient } = require('@prisma/client');
      prisma = new PrismaClient({
        log: ['query', 'info', 'warn', 'error'],
      });
    } catch (error) {
      console.warn('Prisma not available:', (error as Error).message);
      return null;
    }
  }
  return prisma;
};

export { prisma };
export default prisma;
