/**
 * Times how long an angle stays inside [min, max] (e.g. a plank's body line).
 * A stalled camera can deliver frames seconds apart; no single gap is credited
 * beyond `maxFrameGapMs`.
 *
 * @param {{ min?: number, max?: number, maxFrameGapMs?: number }} config
 */
export function createHoldTimer({ min = -Infinity, max = Infinity, maxFrameGapMs = 250 }) {
  let heldMs = 0;
  let lastInPoseAt = null;

  return {
    /** @returns {{ heldMs: number, inPose: boolean }} */
    update(angle, timestampMs) {
      const inPose = angle >= min && angle <= max;
      if (inPose) {
        if (lastInPoseAt !== null) {
          heldMs += Math.min(timestampMs - lastInPoseAt, maxFrameGapMs);
        }
        lastInPoseAt = timestampMs;
      } else {
        lastInPoseAt = null;
      }
      return { heldMs, inPose };
    },

    reset() {
      heldMs = 0;
      lastInPoseAt = null;
    },
  };
}
