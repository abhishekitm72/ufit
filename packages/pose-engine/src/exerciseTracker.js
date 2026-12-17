import { FORM_RULE_PHASES, POSE_MODES, POSE_SIDES } from '@ufit/shared/constants';
import { angleAt } from './geometry.js';
import { getJoint, minVisibility } from './landmarks.js';
import { createOneEuroFilter } from './filters/oneEuroFilter.js';
import { createRepCounter, REP_PHASES } from './counters/repCounter.js';
import { createHoldTimer } from './counters/holdTimer.js';

/** The other side must be this much more visible before we switch to it. */
const SIDE_SWITCH_MARGIN = 0.15;

const jointAngle = (landmarks, [a, b, c], side) =>
  angleAt(getJoint(landmarks, a, side), getJoint(landmarks, b, side), getJoint(landmarks, c, side));

function chooseSide(landmarks, joints, preferred, current) {
  if (preferred !== POSE_SIDES.MOST_VISIBLE) return preferred;
  const left = minVisibility(landmarks, joints, POSE_SIDES.LEFT);
  const right = minVisibility(landmarks, joints, POSE_SIDES.RIGHT);
  if (current === POSE_SIDES.LEFT && right - left < SIDE_SWITCH_MARGIN) return current;
  if (current === POSE_SIDES.RIGHT && left - right < SIDE_SWITCH_MARGIN) return current;
  return right > left ? POSE_SIDES.RIGHT : POSE_SIDES.LEFT;
}

function failsRule(rule, angle) {
  if (Number.isNaN(angle)) return false;
  if (rule.min !== undefined && angle < rule.min) return true;
  if (rule.max !== undefined && angle > rule.max) return true;
  return false;
}

/**
 * Turns a stream of pose landmarks into reps (or hold time) plus form cues,
 * driven entirely by a validated pose config (see @ufit/shared poseConfigSchema).
 * The same code runs live in the browser and over recorded traces in Node.
 *
 * @param {object} config  a parsed pose config
 * @param {{ smoothing?: false | { minCutoff?: number, beta?: number, dCutoff?: number } }} [options]
 */
export function createExerciseTracker(config, { smoothing = {} } = {}) {
  const isHold = config.mode === POSE_MODES.HOLD;
  const counter = isHold ? createHoldTimer(config) : createRepCounter(config);
  const smooth = smoothing === false ? (value) => value : createOneEuroFilter(smoothing);

  let side = null;
  let last = { reps: 0, heldMs: 0, phase: REP_PHASES.REST, angle: null };
  const issueCounts = {};
  const faultsThisRep = new Set();
  const activeHoldFaults = new Set();

  const recordFault = (id) => {
    if (isHold) {
      // Count each time a fault starts, not every frame it lasts
      if (!activeHoldFaults.has(id)) issueCounts[id] = (issueCounts[id] ?? 0) + 1;
      activeHoldFaults.add(id);
    } else {
      faultsThisRep.add(id);
    }
  };

  const evaluateForm = (landmarks, phase) => {
    const cues = [];
    const failing = new Set();
    for (const rule of config.formRules) {
      if (rule.atPhase === FORM_RULE_PHASES.PEAK && phase === REP_PHASES.REST) continue;
      if (minVisibility(landmarks, rule.joints, side) < config.minVisibility) continue;
      if (failsRule(rule, jointAngle(landmarks, rule.joints, side))) {
        cues.push({ id: rule.id, cue: rule.cue });
        failing.add(rule.id);
        recordFault(rule.id);
      }
    }
    for (const id of activeHoldFaults) if (!failing.has(id)) activeHoldFaults.delete(id);
    return cues;
  };

  return {
    /**
     * @param {Array<{x:number,y:number,z?:number,visibility?:number}>} landmarks  33 world landmarks
     * @param {number} timestampMs
     */
    update(landmarks, timestampMs) {
      side = chooseSide(landmarks, config.joints, config.side, side);
      const inFrame = minVisibility(landmarks, config.joints, side) >= config.minVisibility;
      if (!inFrame) {
        return { ...last, inFrame, side, cues: [], issueCounts: { ...issueCounts } };
      }

      const raw = jointAngle(landmarks, config.joints, side);
      const angle = Number.isNaN(raw) ? last.angle : smooth(raw, timestampMs);
      if (angle === null) {
        return { ...last, inFrame, side, cues: [], issueCounts: { ...issueCounts } };
      }

      const result = counter.update(angle, timestampMs);
      const phase = isHold ? (result.inPose ? REP_PHASES.PEAK : REP_PHASES.REST) : result.phase;
      const cues = evaluateForm(landmarks, phase);

      if (result.repCompleted) {
        for (const id of faultsThisRep) issueCounts[id] = (issueCounts[id] ?? 0) + 1;
        faultsThisRep.clear();
      }

      last = {
        reps: isHold ? 0 : result.reps,
        heldMs: isHold ? result.heldMs : 0,
        phase,
        angle,
      };
      return { ...last, inFrame, side, cues, issueCounts: { ...issueCounts } };
    },

    /** What gets saved for the set. */
    summary() {
      return {
        mode: config.mode,
        reps: last.reps,
        heldMs: last.heldMs,
        issueCounts: { ...issueCounts },
      };
    },

    reset() {
      counter.reset();
      side = null;
      last = { reps: 0, heldMs: 0, phase: REP_PHASES.REST, angle: null };
      faultsThisRep.clear();
      activeHoldFaults.clear();
      for (const id of Object.keys(issueCounts)) delete issueCounts[id];
    },
  };
}
