/**
 * Side-agnostic joint names a pose config may reference.
 * The pose engine resolves each to the left or right landmark at runtime.
 */
export const POSE_JOINTS = Object.freeze([
  'shoulder',
  'elbow',
  'wrist',
  'hip',
  'knee',
  'ankle',
  'heel',
  'foot_index',
]);

export const POSE_SIDES = Object.freeze({
  LEFT: 'left',
  RIGHT: 'right',
  MOST_VISIBLE: 'most_visible',
});
export const POSE_SIDE_VALUES = Object.freeze(Object.values(POSE_SIDES));

/** `reps` counts movement cycles; `hold` times a static position (e.g. plank). */
export const POSE_MODES = Object.freeze({
  REPS: 'reps',
  HOLD: 'hold',
});

/** When a form rule is checked during a rep. */
export const FORM_RULE_PHASES = Object.freeze({
  ANY: 'any',
  PEAK: 'peak',
});
export const FORM_RULE_PHASE_VALUES = Object.freeze(Object.values(FORM_RULE_PHASES));
