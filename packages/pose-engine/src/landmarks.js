/** MediaPipe Pose Landmarker (BlazePose) 33-point topology, in index order. */
export const LANDMARK_NAMES = Object.freeze([
  'nose',
  'left_eye_inner',
  'left_eye',
  'left_eye_outer',
  'right_eye_inner',
  'right_eye',
  'right_eye_outer',
  'left_ear',
  'right_ear',
  'mouth_left',
  'mouth_right',
  'left_shoulder',
  'right_shoulder',
  'left_elbow',
  'right_elbow',
  'left_wrist',
  'right_wrist',
  'left_pinky',
  'right_pinky',
  'left_index',
  'right_index',
  'left_thumb',
  'right_thumb',
  'left_hip',
  'right_hip',
  'left_knee',
  'right_knee',
  'left_ankle',
  'right_ankle',
  'left_heel',
  'right_heel',
  'left_foot_index',
  'right_foot_index',
]);

export const LANDMARK_INDEX = Object.freeze(
  Object.fromEntries(LANDMARK_NAMES.map((name, index) => [name, index])),
);

/** Index of a side-agnostic joint ('knee') on a given side ('left'). */
export const landmarkIndex = (joint, side) => LANDMARK_INDEX[`${side}_${joint}`];

export const getJoint = (landmarks, joint, side) => landmarks[landmarkIndex(joint, side)];

/** Lowest visibility among the joints, so one hidden joint fails the check. */
export function minVisibility(landmarks, joints, side) {
  return Math.min(...joints.map((joint) => getJoint(landmarks, joint, side)?.visibility ?? 0));
}
