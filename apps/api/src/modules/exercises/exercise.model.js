import mongoose from 'mongoose';
import {
  CAMERA_VIEW_VALUES,
  EQUIPMENT,
  MUSCLE_GROUPS,
  TRACKING_MODES,
  TRACKING_MODE_VALUES,
} from '@ufit/shared/constants';
import { schemaOptions } from '#core/db/schemaOptions.js';

const { Schema } = mongoose;

const exerciseSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    muscleGroups: { type: [{ type: String, enum: MUSCLE_GROUPS }], default: [] },
    equipment: { type: String, enum: EQUIPMENT, default: 'none' },
    tracking: { type: String, enum: TRACKING_MODE_VALUES, default: TRACKING_MODES.MANUAL },
    cameraView: { type: String, enum: [...CAMERA_VIEW_VALUES, null], default: null },
    /** Validated by poseConfigSchema in @ufit/shared before it is stored. */
    poseConfig: { type: Schema.Types.Mixed, default: null },
    demoVideoUrl: { type: String, default: null },
    /** null = the global library everyone can read; otherwise the coach who made it. */
    owner: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  },
  schemaOptions(),
);

exerciseSchema.index({ owner: 1, name: 1 }, { unique: true });

export const Exercise = mongoose.model('Exercise', exerciseSchema);
