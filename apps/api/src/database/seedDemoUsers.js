import { registerSchema } from '@ufit/shared/schemas';
import { env } from '#config/env.js';
import { logger } from '#config/logger.js';
import { connectDatabase, disconnectDatabase } from '#config/database.js';
import { hashPassword } from '#core/security/password.js';
import { User } from '#modules/users/user.model.js';
import { isLocalDatabase } from './isLocalDatabase.js';
import { DEMO_PASSWORD, demoClient, demoCoach } from './seeds/demoUsers.js';

/**
 * Upserts a demo coach and a client they manage, both signing in with
 * DEMO_PASSWORD. Rerunning resets their name, role, coach and password.
 */
async function seedDemoUsers() {
  // The password is published, so these accounts only ever go into a local database
  if (env.isProduction || !isLocalDatabase(env.MONGODB_URI)) {
    throw new Error('Demo users have a published password: refusing to seed a non-local database');
  }

  // Validate with the same schema sign-up uses, so seeds can't drift from it
  const [coach, client] = [demoCoach, demoClient].map((user) =>
    registerSchema.parse({ ...user, password: DEMO_PASSWORD }),
  );
  const passwordHash = await hashPassword(DEMO_PASSWORD);

  await connectDatabase();

  const upsert = ({ name, email, role }, coachId) =>
    User.findOneAndUpdate(
      { email },
      { $set: { name, role, passwordHash, coach: coachId } },
      { upsert: true, returnDocument: 'after', runValidators: true },
    );

  const savedCoach = await upsert(coach, null);
  await upsert(client, savedCoach._id);

  logger.info(
    { coach: coach.email, client: client.email },
    `Demo users ready, password: ${DEMO_PASSWORD}`,
  );
}

try {
  await seedDemoUsers();
} catch (err) {
  logger.error({ err }, 'Seeding demo users failed');
  process.exitCode = 1;
} finally {
  await disconnectDatabase();
}
