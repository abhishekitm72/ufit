import { describe, expect, it } from 'vitest';
import { createRepCounter } from '../src/counters/repCounter.js';
import { createHoldTimer } from '../src/counters/holdTimer.js';
import { repSignal } from './helpers/syntheticPose.js';

const run = (counter, samples, stepMs = 33) => {
  let state;
  samples.forEach((angle, i) => {
    state = counter.update(angle, i * stepMs);
  });
  return state;
};

describe('createRepCounter', () => {
  it('counts reps where the angle closes (squat)', () => {
    const counter = createRepCounter({ rest: 160, peak: 100 });
    expect(run(counter, repSignal({ rest: 175, peak: 85, count: 3 })).reps).toBe(3);
  });

  it('counts reps where the angle opens (lateral raise)', () => {
    const counter = createRepCounter({ rest: 30, peak: 80 });
    expect(run(counter, repSignal({ rest: 15, peak: 95, count: 4 })).reps).toBe(4);
  });

  it('does not count a half rep that never reaches the peak', () => {
    const counter = createRepCounter({ rest: 160, peak: 100 });
    expect(run(counter, repSignal({ rest: 175, peak: 120, count: 2 })).reps).toBe(0);
  });

  it('ignores jitter around a threshold', () => {
    const counter = createRepCounter({ rest: 160, peak: 100 });
    const jitter = [175, 120, 99, 101, 99, 102, 98, 101, 140, 158, 162, 159, 161, 175];
    expect(run(counter, jitter).reps).toBe(1);
  });

  it('rejects cycles faster than minRepMs', () => {
    const counter = createRepCounter({ rest: 160, peak: 100, minRepMs: 800 });
    // a full cycle in 3 frames ≈ 100ms
    expect(run(counter, [170, 90, 170, 90, 170]).reps).toBe(0);
  });

  it('reports the moment a rep completes', () => {
    const counter = createRepCounter({ rest: 160, peak: 100 });
    counter.update(170, 0);
    counter.update(90, 500);
    expect(counter.update(170, 1000)).toMatchObject({ reps: 1, phase: 'rest', repCompleted: true });
    expect(counter.update(170, 1033).repCompleted).toBe(false);
  });

  it('resets', () => {
    const counter = createRepCounter({ rest: 160, peak: 100 });
    run(counter, repSignal({ rest: 175, peak: 85, count: 2 }));
    counter.reset();
    expect(counter.update(170, 0)).toMatchObject({ reps: 0, phase: 'rest' });
  });
});

describe('createHoldTimer', () => {
  it('accumulates time while the angle stays in range', () => {
    const timer = createHoldTimer({ min: 160 });
    let state;
    for (let t = 0; t <= 1000; t += 50) state = timer.update(170, t);
    expect(state.heldMs).toBe(1000);
    expect(state.inPose).toBe(true);
  });

  it('pauses while out of range', () => {
    const timer = createHoldTimer({ min: 160, maxFrameGapMs: 1000 });
    timer.update(170, 0);
    timer.update(170, 500);
    timer.update(140, 1000);
    const state = timer.update(140, 1500);
    expect(state).toMatchObject({ heldMs: 500, inPose: false });
  });

  it('does not credit a long gap between frames', () => {
    const timer = createHoldTimer({ min: 160, maxFrameGapMs: 250 });
    timer.update(170, 0);
    expect(timer.update(170, 5000).heldMs).toBe(250);
  });
});
