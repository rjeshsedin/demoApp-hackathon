import { Router } from 'express';
import { createOrder, getAllOrders } from '../controllers/order.controller';
import { validate } from '../middlewares/validate';
import { createOrderSchema } from '../validators/order.schema';

const router = Router();

router.post('/', validate(createOrderSchema), createOrder);
router.get('/', getAllOrders);

export default router;
