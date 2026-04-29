import { Router } from 'express';
import { createUser, getAllUsers, getUserById } from '../controllers/user.controller';
import { validate } from '../middlewares/validate';
import { createUserSchema } from '../validators/user.schema';

const router = Router();

router.post('/', validate(createUserSchema), createUser);
router.get('/', getAllUsers);
router.get('/:id', getUserById);

export default router;
