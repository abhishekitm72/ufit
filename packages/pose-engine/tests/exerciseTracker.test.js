import { describe, expect, it } from 'vitest';
import { createExerciseTracker } from '../src/exerciseTracker.js';
import { repSignal, squatPose } from './helpers/syntheticPose.js';

const squatConfig = {
  mode: 'reps',
  joints: ['hip', 'knee', 'ankle'],
  side: 'most_visible',
  minVisibility: 0.5,
  rest: 160,
  peak: 100,
  minRepMs: 0,
  formRules: [
    {
      id: 'chest_up',
      joints: ['shoulder', 'hip', 'knee'],
      min: 50,
      atPhase: 'peak',
      cue: 'Keep your chest up',
    },
  ],
};

const feed = (tracker, frames) => {
  let state;
  frames.forEach((pose, i) => {
    state = tracker.update(pose, i * 33);
  });
  return state;
};

describe('createExerciseTracker', () => {
  it('counts squat reps from landmarks', () => {
    const tracker = createExerciseTracker(squatConfig, { smoothing: false });
    const frames = repSignal({ rest: 175, peak: 85, count: 3 }).map((kneeDeg) =>
      squatPose({ kneeDeg }),
    );
    const state = feed(tracker, frames);
    expect(state.reps).toBe(3);
    expect(state.inFrame).toBe(true);
    expect(state.side).toBe('left');
  });

  it('picks the side the camera can see', () => {
    const tracker = createExerciseTracker(squatConfig, { smoothing: false });
    const state = tracker.update(squatPose({ kneeDeg: 170, side: 'right' }), 0);
    expect(state.side).toBe('right');
  });

  it('stops counting while key joints are out of view', () => {
    const tracker = createExerciseTracker(squatConfig, { smoothing: false });
    const frames = repSignal({ rest: 175, peak: 85, count: 2 }).map((kneeDeg) =>
      squatPose({ kneeDeg, visibility: 0.2 }),
    );
    const state = feed(tracker, frames);
    expect(state).toMatchObject({ inFrame: false, reps: 0 });
  });

  it('cues a form fault and counts it once per rep', () => {
    const tracker = createExerciseTracker(squatConfig, { smoothing: false });
    // torso folds to 35° at the bottom of every rep
    const frames = repSignal({ rest: 175, peak: 85, count: 2 }).map((kneeDeg) =>
      squatPose({ kneeDeg, hipDeg: kneeDeg < 100 ? 35 : 170 }),
    );
    let sawCue = false;
    let state;
    frames.forEach((pose, i) => {
      state = tracker.update(pose, i * 33);
      if (state.cues.some((c) => c.id === 'chest_up')) sawCue = true;
    });
    expect(sawCue).toBe(true);
    expect(state.reps).toBe(2);
    expect(state.issueCounts).toEqual({ chest_up: 2 });
  });

  it('times a hold', () => {
    const plank = {
      mode: 'hold',
      joints: ['hip', 'knee', 'ankle'],
      side: 'left',
      minVisibility: 0.5,
      min: 160,
      formRules: [],
    };
    const tracker = createExerciseTracker(plank, { smoothing: false });
    let state;
    for (let t = 0; t <= 2000; t += 50) state = tracker.update(squatPose({ kneeDeg: 175 }), t);
    expect(state.heldMs).toBe(2000);
  });

  it('summarises a set', () => {
    const tracker = createExerciseTracker(squatConfig, { smoothing: false });
    feed(
      tracker,
      repSignal({ rest: 175, peak: 85, count: 1 }).map((kneeDeg) => squatPose({ kneeDeg })),
    );
    expect(tracker.summary()).toEqual({ mode: 'reps', reps: 1, heldMs: 0, issueCounts: {} });
  });
});
