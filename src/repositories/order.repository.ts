import { Order, Prisma } from '@prisma/client';
import { prisma } from '../config/prisma';

export class OrderRepository {
  async createOrderWithItems(userId: string, items: { productId: string; quantity: number; price: number }[], totalAmount: number): Promise<Order> {
    return prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          userId,
          totalAmount,
          items: {
            create: items.map(item => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
        include: {
          items: true,
        },
      });

      // Decrease product stock
      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              decrement: item.quantity
            }
          }
        });
      }

      return order;
    });
  }

  async findAll(): Promise<Order[]> {
    return prisma.order.findMany({
      include: {
        items: true,
        user: {
          select: { name: true, email: true }
        }
      }
    });
  }

  async findById(id: string): Promise<Order | null> {
    return prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
      }
    });
  }
}
