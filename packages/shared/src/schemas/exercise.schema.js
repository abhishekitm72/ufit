import { z } from 'zod';
import {
  CAMERA_VIEW_VALUES,
  EQUIPMENT,
  MUSCLE_GROUPS,
  TRACKING_MODES,
  TRACKING_MODE_VALUES,
} from '../constants/exercise.js';
import { emptyToNull, listQuerySchema, optionalQueryEnum } from './common.schema.js';
import { poseConfigSchema } from './pose.schema.js';

// Fields carry no defaults here on purpose: Zod applies defaults even inside
// .partial(), which would silently overwrite stored values on update.
const fields = {
  name: z.string().trim().min(2, 'Use at least 2 characters').max(80),
  description: z.string().trim().max(1000),
  muscleGroups: z.array(z.enum(MUSCLE_GROUPS)).min(1, 'Pick at least one muscle group'),
  equipment: z.enum(EQUIPMENT),
  tracking: z.enum(TRACKING_MODE_VALUES),
  cameraView: emptyToNull(z.enum(CAMERA_VIEW_VALUES).nullable()),
  demoVideoUrl: emptyToNull(z.url('Enter a full link starting with https://').nullable()),
  poseConfig: poseConfigSchema.nullable(),
};

const requireCameraView = (data, ctx) => {
  if (data.tracking === TRACKING_MODES.CAMERA && data.cameraView === null) {
    ctx.addIssue({
      code: 'custom',
      path: ['cameraView'],
      message: 'Choose where the phone goes for camera tracking',
    });
  }
};

export const exerciseCreateSchema = z
  .object({
    ...fields,
    description: fields.description.default(''),
    equipment: fields.equipment.default('none'),
    tracking: fields.tracking.default(TRACKING_MODES.MANUAL),
    cameraView: fields.cameraView.default(null),
    demoVideoUrl: fields.demoVideoUrl.default(null),
    poseConfig: fields.poseConfig.default(null),
  })
  .superRefine(requireCameraView);

export const exerciseUpdateSchema = z
  .object(fields)
  .partial()
  .refine((data) => Object.keys(data).length > 0, { message: 'Nothing to update' })
  .superRefine(requireCameraView);

export const exerciseListQuerySchema = listQuerySchema.extend({
  tracking: optionalQueryEnum(TRACKING_MODE_VALUES),
  muscleGroup: optionalQueryEnum(MUSCLE_GROUPS),
});
