import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from './logger.js';

// Every request body, query and param is schema-validated before it reaches a
// query (middlewares/validate.js). That, not a sanitiser, is what blocks
// operator injection such as { "email": { "$gt": "" } }.
mongoose.set('strictQuery', true);

export async function connectDatabase() {
  mongoose.connection.on('disconnected', () => logger.warn('MongoDB disconnected'));
  mongoose.connection.on('reconnected', () => logger.info('MongoDB reconnected'));

  await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 10_000 });
  logger.info({ db: mongoose.connection.name }, 'MongoDB connected');
}

/** Intentional disconnect: drop the listeners first so it isn't logged as an outage. */
export function disconnectDatabase() {
  mongoose.connection.removeAllListeners('disconnected');
  mongoose.connection.removeAllListeners('reconnected');
  return mongoose.disconnect();
}

export const isDatabaseReady = () => mongoose.connection.readyState === 1;
