import mongoose from 'mongoose';
import { ROLES, ROLE_VALUES } from '@ufit/shared/constants';
import { schemaOptions } from '#core/db/schemaOptions.js';

const { Schema } = mongoose;

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ROLE_VALUES, required: true, default: ROLES.COACH },
    /** For clients: the coach who manages them. */
    coach: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    /** Bumped on sign-out to revoke every refresh token at once. */
    tokenVersion: { type: Number, default: 0, select: false },
  },
  schemaOptions({ hidden: ['passwordHash', 'tokenVersion'] }),
);

export const User = mongoose.model('User', userSchema);
