import { Router } from 'express';
import { isDatabaseReady } from '#config/database.js';
import { ApiError } from '#core/errors/ApiError.js';
import { sendSuccess } from '#core/http/response.js';
import authRoutes from '#modules/auth/auth.routes.js';
import userRoutes from '#modules/users/user.routes.js';
import exerciseRoutes from '#modules/exercises/exercise.routes.js';

/** Mounted at /api/v1. Add each new module's router here. */
const router = Router();

// 503 while the database is down, so uptime monitors and load balancers notice
router.get('/health', (_req, res) => {
  if (!isDatabaseReady()) throw ApiError.serviceUnavailable('Database is unavailable');
  sendSuccess(res, { status: 'ok', database: 'up', uptimeSec: Math.round(process.uptime()) });
});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/exercises', exerciseRoutes);

export default router;
