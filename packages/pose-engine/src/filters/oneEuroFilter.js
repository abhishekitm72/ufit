/**
 * One Euro filter (Casiez et al., 2012): strong smoothing when the signal is
 * still, little lag when it moves fast. Ideal for jittery pose landmarks.
 *
 * @param {object} [options]
 * @param {number} [options.minCutoff=1]  Hz. Lower = smoother when still.
 * @param {number} [options.beta=0.02]    Speed coefficient. Higher = less lag when moving.
 * @param {number} [options.dCutoff=1]    Hz. Cutoff for the speed estimate.
 * @returns {(value: number, timestampMs: number) => number}
 */
export function createOneEuroFilter({ minCutoff = 1, beta = 0.02, dCutoff = 1 } = {}) {
  let prevValue = null;
  let prevSpeed = 0;
  let prevTime = null;

  const alpha = (elapsedSec, cutoff) => {
    const r = 2 * Math.PI * cutoff * elapsedSec;
    return r / (r + 1);
  };

  return function filter(value, timestampMs) {
    if (prevTime === null) {
      prevValue = value;
      prevTime = timestampMs;
      return value;
    }

    const elapsedSec = (timestampMs - prevTime) / 1000;
    if (elapsedSec <= 0) return prevValue;

    const speed = (value - prevValue) / elapsedSec;
    const smoothedSpeed = prevSpeed + alpha(elapsedSec, dCutoff) * (speed - prevSpeed);
    const cutoff = minCutoff + beta * Math.abs(smoothedSpeed);
    const smoothed = prevValue + alpha(elapsedSec, cutoff) * (value - prevValue);

    prevValue = smoothed;
    prevSpeed = smoothedSpeed;
    prevTime = timestampMs;
    return smoothed;
  };
}
