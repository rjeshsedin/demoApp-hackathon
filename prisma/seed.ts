import { PrismaClient } from '@prisma/client';
import { logger } from '../src/utils/logger';

const prisma = new PrismaClient();

async function main() {
  logger.info('Start seeding...');
  
  const product1 = await prisma.product.create({
    data: {
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse',
      price: 29.99,
      stock: 100,
    },
  });
  
  const product2 = await prisma.product.create({
    data: {
      name: 'Mechanical Keyboard',
      description: 'RGB mechanical keyboard with blue switches',
      price: 89.99,
      stock: 50,
    },
  });

  const product3 = await prisma.product.create({
    data: {
      name: '27-inch Monitor',
      description: '4K IPS Display Monitor',
      price: 299.99,
      stock: 20,
    },
  });

  logger.info(`Created products: ${product1.name}, ${product2.name}, ${product3.name}`);
  logger.info('Seeding finished.');
}

main()
  .catch((e) => {
    logger.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
