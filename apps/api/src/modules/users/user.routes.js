import { Router } from 'express';
import { authenticate } from '#middlewares/authenticate.js';
import { userController } from './user.controller.js';

const router = Router();

router.get('/me', authenticate, userController.me);

export default router;
