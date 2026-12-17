import { z } from 'zod';
import {
  FORM_RULE_PHASES,
  FORM_RULE_PHASE_VALUES,
  POSE_JOINTS,
  POSE_MODES,
  POSE_SIDES,
  POSE_SIDE_VALUES,
} from '../constants/pose.js';

/** Hysteresis: rest and peak closer than this make the counter flicker. */
const MIN_REP_ANGLE_GAP = 20;

const jointSchema = z.enum(POSE_JOINTS);
/** [a, b, c] — the angle is measured at b. */
const jointTripletSchema = z.tuple([jointSchema, jointSchema, jointSchema]);
const angleSchema = z.number().min(0).max(180);

const hasBound = (value) => value.min !== undefined || value.max !== undefined;
const boundIssue = { message: 'Set a min or a max angle', path: ['min'] };

const formRuleSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-z][a-z0-9_]*$/, 'Use snake_case')
      .max(40),
    joints: jointTripletSchema,
    min: angleSchema.optional(),
    max: angleSchema.optional(),
    atPhase: z.enum(FORM_RULE_PHASE_VALUES).default(FORM_RULE_PHASES.ANY),
    cue: z.string().trim().min(2).max(80),
  })
  .refine(hasBound, boundIssue);

const sharedFields = {
  joints: jointTripletSchema,
  side: z.enum(POSE_SIDE_VALUES).default(POSE_SIDES.MOST_VISIBLE),
  minVisibility: z.number().min(0).max(1).default(0.5),
  formRules: z.array(formRuleSchema).max(10).default([]),
};

/**
 * A rep starts at `rest`, must pass `peak`, and ends back at `rest`.
 * Direction is implied: rest > peak means the angle closes (squat), rest < peak means it opens (raise).
 */
const repsConfigSchema = z
  .object({
    mode: z.literal(POSE_MODES.REPS),
    ...sharedFields,
    rest: angleSchema,
    peak: angleSchema,
    minRepMs: z.number().int().min(0).max(10_000).default(600),
  })
  .refine((config) => Math.abs(config.rest - config.peak) >= MIN_REP_ANGLE_GAP, {
    message: `Rest and peak angles must be at least ${MIN_REP_ANGLE_GAP}° apart`,
    path: ['peak'],
  });

/** Time spent with the angle inside [min, max] counts as held. */
const holdConfigSchema = z
  .object({
    mode: z.literal(POSE_MODES.HOLD),
    ...sharedFields,
    min: angleSchema.optional(),
    max: angleSchema.optional(),
  })
  .refine(hasBound, boundIssue);

export const poseConfigSchema = z.discriminatedUnion('mode', [repsConfigSchema, holdConfigSchema]);
