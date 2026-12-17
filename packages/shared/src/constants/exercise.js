/** How a set of this exercise is recorded. */
export const TRACKING_MODES = Object.freeze({
  CAMERA: 'camera',
  MANUAL: 'manual',
});
export const TRACKING_MODE_VALUES = Object.freeze(Object.values(TRACKING_MODES));

/** Where the client places the phone for camera-tracked exercises. */
export const CAMERA_VIEWS = Object.freeze({
  FRONT: 'front',
  SIDE: 'side',
});
export const CAMERA_VIEW_VALUES = Object.freeze(Object.values(CAMERA_VIEWS));

export const MUSCLE_GROUPS = Object.freeze([
  'chest',
  'back',
  'shoulders',
  'biceps',
  'triceps',
  'core',
  'glutes',
  'quads',
  'hamstrings',
  'calves',
  'upper_body',
  'lower_body',
  'abs',
  'push',
  'pull',
  'legs',
]);

export const EQUIPMENT = Object.freeze([
  'none',
  'dumbbell',
  'barbell',
  'kettlebell',
  'band',
  'machine',
  'other',
]);
