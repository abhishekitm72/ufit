import { Router } from 'express';
import { isDatabaseReady } from '#config/database.js';
import { sendSuccess } from '#core/http/response.js';
import authRoutes from '#modules/auth/auth.routes.js';
import userRoutes from '#modules/users/user.routes.js';
import exerciseRoutes from '#modules/exercises/exercise.routes.js';

/** Mounted at /api/v1. Add each new module's router here. */
const router = Router();

router.get('/health', (_req, res) =>
  sendSuccess(res, {
    status: 'ok',
    database: isDatabaseReady() ? 'up' : 'down',
    uptimeSec: Math.round(process.uptime()),
  }),
);

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/exercises', exerciseRoutes);

export default router;
