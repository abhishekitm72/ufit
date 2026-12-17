import { Router } from 'express';
import { ROLES } from '@ufit/shared/constants';
import {
  exerciseCreateSchema,
  exerciseListQuerySchema,
  exerciseUpdateSchema,
  idParamsSchema,
} from '@ufit/shared/schemas';
import { authenticate } from '#middlewares/authenticate.js';
import { authorize } from '#middlewares/authorize.js';
import { validate } from '#middlewares/validate.js';
import { exerciseController as controller } from './exercise.controller.js';

const router = Router();
const coachOnly = authorize(ROLES.COACH);

router.use(authenticate);

router.get('/', validate({ query: exerciseListQuerySchema }), controller.list);
router.get('/:id', validate({ params: idParamsSchema }), controller.getById);
router.post('/', coachOnly, validate({ body: exerciseCreateSchema }), controller.create);
router.patch(
  '/:id',
  coachOnly,
  validate({ params: idParamsSchema, body: exerciseUpdateSchema }),
  controller.update,
);
router.delete('/:id', coachOnly, validate({ params: idParamsSchema }), controller.remove);

export default router;
