import { ROLES } from '@ufit/shared/constants';
import { createCrudController } from '#core/http/createCrudController.js';
import { exerciseService } from './exercise.service.js';

/** The coach whose library this user works from. */
const libraryOwnerId = (user) => (user.role === ROLES.COACH ? user.id : user.coachId);

/**
 * Read: the global library plus the coach's own exercises, with optional filters.
 * Write: only exercises the coach owns — the global library is read-only.
 */
function scope(req, access) {
  if (access === 'write') return { owner: req.user.id };

  const { tracking, muscleGroup } = req.validated.query ?? {};
  return {
    owner: { $in: [null, libraryOwnerId(req.user)] },
    ...(tracking && { tracking }),
    ...(muscleGroup && { muscleGroups: muscleGroup }),
  };
}

export const exerciseController = createCrudController(exerciseService, {
  scope,
  prepareCreate: (req) => ({ ...req.validated.body, owner: req.user.id }),
});
