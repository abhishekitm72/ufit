export const REP_PHASES = Object.freeze({ REST: 'rest', PEAK: 'peak' });

/**
 * Two-state rep counter with hysteresis.
 * A rep = leave `rest`, pass `peak`, come back past `rest`. The gap between the
 * two thresholds is what stops jitter near either one from double counting.
 * Direction is implied: rest > peak means the angle closes (squat, push-up).
 *
 * @param {{ rest: number, peak: number, minRepMs?: number }} config
 */
export function createRepCounter({ rest, peak, minRepMs = 0 }) {
  const closes = peak < rest;
  const pastPeak = (angle) => (closes ? angle <= peak : angle >= peak);
  const backAtRest = (angle) => (closes ? angle >= rest : angle <= rest);

  let phase = REP_PHASES.REST;
  let reps = 0;
  let cycleStartedAt = null;

  return {
    /** @returns {{ reps: number, phase: string, repCompleted: boolean }} */
    update(angle, timestampMs) {
      let repCompleted = false;
      cycleStartedAt ??= timestampMs;

      if (phase === REP_PHASES.REST && pastPeak(angle)) {
        phase = REP_PHASES.PEAK;
      } else if (phase === REP_PHASES.PEAK && backAtRest(angle)) {
        phase = REP_PHASES.REST;
        // Too-fast cycles are landmark glitches, not reps
        if (timestampMs - cycleStartedAt >= minRepMs) {
          reps += 1;
          repCompleted = true;
        }
        cycleStartedAt = timestampMs;
      }

      return { reps, phase, repCompleted };
    },

    reset() {
      phase = REP_PHASES.REST;
      reps = 0;
      cycleStartedAt = null;
    },
  };
}
