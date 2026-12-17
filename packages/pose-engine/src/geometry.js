const RAD_TO_DEG = 180 / Math.PI;

/**
 * Angle in degrees at point `b`, formed by a–b–c. Uses z when present.
 * Feed it world landmarks (metres): normalised image landmarks put z on a
 * different scale than x and y.
 * @returns {number} 0–180, or NaN when two points coincide
 */
export function angleAt(a, b, c) {
  const abx = a.x - b.x;
  const aby = a.y - b.y;
  const abz = (a.z ?? 0) - (b.z ?? 0);
  const cbx = c.x - b.x;
  const cby = c.y - b.y;
  const cbz = (c.z ?? 0) - (b.z ?? 0);

  const lengths = Math.hypot(abx, aby, abz) * Math.hypot(cbx, cby, cbz);
  if (lengths === 0) return Number.NaN;

  const cos = (abx * cbx + aby * cby + abz * cbz) / lengths;
  return Math.acos(Math.min(1, Math.max(-1, cos))) * RAD_TO_DEG;
}
