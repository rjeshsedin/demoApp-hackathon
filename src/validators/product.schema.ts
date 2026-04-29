import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Product name is required',
    }).min(2, 'Product name must be at least 2 characters'),
    description: z.string({
      required_error: 'Description is required',
    }).min(5, 'Description must be at least 5 characters'),
    price: z.number({
      required_error: 'Price is required',
    }).positive('Price must be greater than 0'),
    stock: z.number({
      required_error: 'Stock is required',
    }).int('Stock must be an integer').nonnegative('Stock cannot be negative'),
  }),
});

export const updateProductSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid product ID format'),
  }),
  body: z.object({
    name: z.string().min(2).optional(),
    description: z.string().min(5).optional(),
    price: z.number().positive().optional(),
    stock: z.number().int().nonnegative().optional(),
  }).refine(data => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update'
  }),
});
