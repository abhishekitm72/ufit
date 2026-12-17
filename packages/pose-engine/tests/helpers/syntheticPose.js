import { LANDMARK_INDEX } from '../../src/landmarks.js';

const toRad = (deg) => (deg * Math.PI) / 180;

/** 33 landmarks, all at the origin and fully visible. */
export function blankPose(visibility = 1) {
  return Array.from({ length: 33 }, () => ({ x: 0, y: 0, z: 0, visibility }));
}

/** Seen side-on, the far side of the body is mostly hidden. */
const FAR_SIDE_VISIBILITY = 0.1;

/**
 * Side-on pose with the knee bent to `kneeDeg` and the torso leaning so the
 * shoulder–hip–knee angle is `hipDeg`. `side` is the side facing the camera.
 */
export function squatPose({ kneeDeg, hipDeg = 170, side = 'left', visibility = 1 }) {
  const pose = blankPose(FAR_SIDE_VISIBILITY);
  const at = (joint) => {
    const point = pose[LANDMARK_INDEX[`${side}_${joint}`]];
    point.visibility = visibility;
    return point;
  };

  Object.assign(at('knee'), { x: 0, y: 0 });
  Object.assign(at('ankle'), { x: 0, y: 1 });
  // hip sits kneeDeg away from the knee→ankle direction
  const hip = { x: Math.sin(toRad(kneeDeg)), y: Math.cos(toRad(kneeDeg)) };
  Object.assign(at('hip'), hip);
  // shoulder sits hipDeg away from the hip→knee direction
  const toKnee = Math.atan2(-hip.y, -hip.x);
  const shoulderDir = toKnee + toRad(hipDeg);
  Object.assign(at('shoulder'), {
    x: hip.x + Math.cos(shoulderDir),
    y: hip.y + Math.sin(shoulderDir),
  });
  return pose;
}

/** Angle samples for `count` reps moving rest → peak → rest, `stepMs` apart. */
export function repSignal({ rest, peak, count, framesPerHalf = 10 }) {
  const samples = [];
  for (let rep = 0; rep < count; rep += 1) {
    for (let i = 0; i < framesPerHalf; i += 1)
      samples.push(rest + ((peak - rest) * i) / framesPerHalf);
    for (let i = 0; i < framesPerHalf; i += 1)
      samples.push(peak + ((rest - peak) * i) / framesPerHalf);
  }
  samples.push(rest);
  return samples;
}
