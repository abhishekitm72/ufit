import { describe, expect, it } from 'vitest';
import { createOneEuroFilter } from '../src/filters/oneEuroFilter.js';

const variance = (values) => {
  const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
  return values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
};

describe('createOneEuroFilter', () => {
  it('passes the first sample through unchanged', () => {
    const filter = createOneEuroFilter();
    expect(filter(42, 0)).toBe(42);
  });

  it('keeps a constant signal constant', () => {
    const filter = createOneEuroFilter();
    let out;
    for (let t = 0; t < 1000; t += 33) out = filter(120, t);
    expect(out).toBeCloseTo(120);
  });

  it('reduces jitter on a still pose', () => {
    const filter = createOneEuroFilter();
    // deterministic ±4° jitter around 150°
    const raw = Array.from({ length: 90 }, (_, i) => 150 + (i % 2 === 0 ? 4 : -4));
    const smoothed = raw.map((v, i) => filter(v, i * 33));
    expect(variance(smoothed.slice(10))).toBeLessThan(variance(raw) / 4);
  });

  it('catches up with a real movement', () => {
    const filter = createOneEuroFilter();
    let out = filter(170, 0);
    for (let t = 33; t <= 660; t += 33) out = filter(90, t);
    expect(out).toBeLessThan(95);
  });
});
