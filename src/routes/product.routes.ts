import { Router } from 'express';
import { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct } from '../controllers/product.controller';
import { validate } from '../middlewares/validate';
import { createProductSchema, updateProductSchema } from '../validators/product.schema';

const router = Router();

router.post('/', validate(createProductSchema), createProduct);
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.put('/:id', validate(updateProductSchema), updateProduct);
router.delete('/:id', deleteProduct);

export default router;
