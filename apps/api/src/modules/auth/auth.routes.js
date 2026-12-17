import { Router } from 'express';
import { loginSchema, registerSchema } from '@ufit/shared/schemas';
import { authRateLimiter } from '#middlewares/rateLimiter.js';
import { validate } from '#middlewares/validate.js';
import { authController } from './auth.controller.js';

const router = Router();

router.post(
  '/register',
  authRateLimiter,
  validate({ body: registerSchema }),
  authController.register,
);
router.post('/login', authRateLimiter, validate({ body: loginSchema }), authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);

export default router;
