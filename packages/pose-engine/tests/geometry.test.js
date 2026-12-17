import { describe, expect, it } from 'vitest';
import { angleAt } from '../src/geometry.js';
import { LANDMARK_INDEX, LANDMARK_NAMES, landmarkIndex } from '../src/landmarks.js';
import { POSE_JOINTS } from '@ufit/shared/constants';

describe('angleAt', () => {
  it('measures a right angle at the middle point', () => {
    expect(angleAt({ x: 1, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 1 })).toBeCloseTo(90);
  });

  it('measures a straight line as 180°', () => {
    expect(angleAt({ x: -1, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 })).toBeCloseTo(
      180,
    );
  });

  it('uses depth when present', () => {
    expect(angleAt({ x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 })).toBeCloseTo(
      90,
    );
  });

  it('returns NaN when two points coincide', () => {
    expect(angleAt({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 })).toBeNaN();
  });
});

describe('landmarks', () => {
  it('follows the 33-point MediaPipe pose topology', () => {
    expect(LANDMARK_NAMES).toHaveLength(33);
    expect(LANDMARK_INDEX.left_shoulder).toBe(11);
    expect(LANDMARK_INDEX.left_knee).toBe(25);
    expect(LANDMARK_INDEX.right_foot_index).toBe(32);
  });

  it('resolves every joint a pose config may name, on both sides', () => {
    for (const joint of POSE_JOINTS) {
      expect(landmarkIndex(joint, 'left')).toBeTypeOf('number');
      expect(landmarkIndex(joint, 'right')).toBeTypeOf('number');
    }
  });
});
