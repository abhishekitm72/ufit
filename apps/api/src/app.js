import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { pinoHttp } from 'pino-http';
import { env } from '#config/env.js';
import { logger } from '#config/logger.js';
import { errorHandler } from '#middlewares/errorHandler.js';
import { notFound } from '#middlewares/notFound.js';
import apiRoutes from '#routes/index.js';

/**
 * Builds the Express app without listening, so tests can drive it directly.
 *
 * @param {{ ensureDatabase?: () => Promise<unknown> }} [options]
 *   ensureDatabase is awaited before every request. Serverless hosts (api/index.js
 *   on Vercel) pass connectDatabase, since no long-running process connects first.
 */
export function createApp({ ensureDatabase } = {}) {
  const app = express();

  app.set('trust proxy', 1);
  app.use(
    pinoHttp({
      logger,
      autoLogging: { ignore: (req) => req.url === '/api/v1/health' },
      // One short line per request; headers stay out of the logs
      serializers: {
        req: (req) => ({ id: req.id, method: req.method, url: req.url }),
        res: (res) => ({ statusCode: res.statusCode }),
      },
      customSuccessMessage: (req, res, responseTime) =>
        `${req.method} ${req.url} ${res.statusCode} ${Math.round(responseTime)}ms`,
      customErrorMessage: (req, res, err) =>
        `${req.method} ${req.url} ${res.statusCode} ${err.message}`,
      customLogLevel: (_req, res, err) => {
        if (err || res.statusCode >= 500) return 'error';
        return res.statusCode >= 400 ? 'warn' : 'info';
      },
    }),
  );
  app.use(helmet());
  app.use(cors({ origin: env.clientOrigins, credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(cookieParser());

  if (ensureDatabase) {
    app.use(async (_req, _res, next) => {
      await ensureDatabase();
      next();
    });
  }

  app.use('/api/v1', apiRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
