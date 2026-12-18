import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from './logger.js';

// Every request body, query and param is schema-validated before it reaches a
// query (middlewares/validate.js). That, not a sanitiser, is what blocks
// operator injection such as { "email": { "$gt": "" } }.
mongoose.set('strictQuery', true);

let connecting = null;

/**
 * Connects once per process. Concurrent callers share the same attempt, and a
 * failed attempt is forgotten so the next call retries. On Vercel every request
 * calls this, and a warm function instance reuses the open connection.
 */
export function connectDatabase() {
  connecting ??= openConnection().catch((err) => {
    connecting = null;
    throw err;
  });
  return connecting;
}

async function openConnection() {
  await mongoose.connect(env.MONGODB_URI, {
    ...(env.MONGODB_DB_NAME && { dbName: env.MONGODB_DB_NAME }),
    serverSelectionTimeoutMS: 10_000,
    // Many serverless instances can run at once: keep each one's share of the
    // database's connection limit small
    maxPoolSize: 10,
  });
  mongoose.connection.on('disconnected', () => logger.warn('MongoDB disconnected'));
  mongoose.connection.on('reconnected', () => logger.info('MongoDB reconnected'));
  logger.info({ db: mongoose.connection.name }, 'MongoDB connected');
}

/** Intentional disconnect: drop the listeners first so it isn't logged as an outage. */
export function disconnectDatabase() {
  connecting = null;
  mongoose.connection.removeAllListeners('disconnected');
  mongoose.connection.removeAllListeners('reconnected');
  return mongoose.disconnect();
}

export const isDatabaseReady = () => mongoose.connection.readyState === 1;
