import { rateLimit } from 'express-rate-limit';
import { env } from '#config/env.js';
import { ApiError } from '#core/errors/ApiError.js';

/**
 * Builds a rate limiter that answers with the standard error envelope.
 * @param {{ windowMs: number, limit: number }} options
 */
const createRateLimiter = ({ windowMs, limit }) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skip: () => env.isTest,
    handler: (_req, _res, next) => next(ApiError.tooManyRequests()),
  });

/** Slows down password guessing on sign-in and sign-up. */
export const authRateLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, limit: 20 });
