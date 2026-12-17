import { env } from '#config/env.js';
import { logger } from '#config/logger.js';
import { connectDatabase, disconnectDatabase } from '#config/database.js';
import { createApp } from './app.js';

const SHUTDOWN_TIMEOUT_MS = 10_000;

await connectDatabase();

const server = createApp().listen(env.PORT, () => {
  logger.info(`API ready on http://localhost:${env.PORT}/api/v1`);
});

let shuttingDown = false;
function shutdown(reason, exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info({ reason }, 'Shutting down');

  // Stop taking connections, let in-flight requests finish, then close the DB
  server.close(async () => {
    await disconnectDatabase();
    process.exit(exitCode);
  });
  setTimeout(() => process.exit(1), SHUTDOWN_TIMEOUT_MS).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (err) => {
  logger.fatal({ err }, 'Unhandled promise rejection');
  shutdown('unhandledRejection', 1);
});
