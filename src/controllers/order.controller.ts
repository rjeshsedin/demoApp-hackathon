import { Request, Response, NextFunction } from 'express';
import { OrderService } from '../services/order.service';

const orderService = new OrderService();

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, items } = req.body;
    const order = await orderService.createOrder(userId, items);
    res.status(201).json({ status: 'success', data: order });
  } catch (error) {
    next(error);
  }
};

export const getAllOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json({ status: 'success', data: orders });
  } catch (error) {
    next(error);
  }
};
