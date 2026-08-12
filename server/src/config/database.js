let prisma;

try {
  const { PrismaClient } = require('@prisma/client');
  prisma = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

  // Handle connection errors
  prisma.$on('error', (e) => {
    console.error('Prisma Client Error:', e);
  });

  // Graceful shutdown
  process.on('beforeExit', async () => {
    await prisma.$disconnect();
  });
} catch (error) {
  console.warn('Prisma client not available. Database features will be disabled.');
  prisma = null;
}

module.exports = prisma;
