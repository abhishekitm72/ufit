import { exerciseCreateSchema } from '@ufit/shared/schemas';
import { logger } from '#config/logger.js';
import { connectDatabase, disconnectDatabase } from '#config/database.js';
import { Exercise } from '#modules/exercises/exercise.model.js';
import { globalExercises } from './seeds/exercises.js';

/** Upserts the global exercise library. Safe to run repeatedly. */
async function seed() {
  await connectDatabase();

  // Validate with the same schema the API uses, so seeds can't drift from it
  const exercises = globalExercises.map((exercise) => exerciseCreateSchema.parse(exercise));

  const result = await Exercise.bulkWrite(
    exercises.map((exercise) => ({
      updateOne: {
        filter: { owner: null, name: exercise.name },
        update: { $set: { ...exercise, owner: null } },
        upsert: true,
      },
    })),
  );

  logger.info(
    { inserted: result.upsertedCount, updated: result.modifiedCount },
    'Global exercise library seeded',
  );
}

try {
  await seed();
} catch (err) {
  logger.error({ err }, 'Seeding failed');
  process.exitCode = 1;
} finally {
  await disconnectDatabase();
}
