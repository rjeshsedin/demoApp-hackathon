import { z } from 'zod';

export const createOrderSchema = z.object({
  body: z.object({
    userId: z.string({
      required_error: 'User ID is required',
    }).uuid('Invalid User ID format'),
    items: z.array(z.object({
      productId: z.string({
        required_error: 'Product ID is required',
      }).uuid('Invalid Product ID format'),
      quantity: z.number({
        required_error: 'Quantity is required',
      }).int().positive('Quantity must be greater than 0'),
    })).min(1, 'Order must contain at least one item'),
  }),
});
