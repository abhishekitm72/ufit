import jwt from 'jsonwebtoken';
import { env } from '#config/env.js';

const ALGORITHM = 'HS256';

/** Short-lived token sent as `Authorization: Bearer …`. */
export function signAccessToken(user) {
  return jwt.sign(
    { role: user.role, coachId: user.coach ? String(user.coach) : null },
    env.JWT_ACCESS_SECRET,
    { subject: String(user.id), expiresIn: env.ACCESS_TOKEN_TTL, algorithm: ALGORITHM },
  );
}

/**
 * Long-lived token kept in an httpOnly cookie. `ver` must match the user's
 * tokenVersion, so bumping that version signs the user out everywhere.
 */
export function signRefreshToken(user) {
  return jwt.sign({ ver: user.tokenVersion ?? 0 }, env.JWT_REFRESH_SECRET, {
    subject: String(user.id),
    expiresIn: `${env.REFRESH_TOKEN_TTL_DAYS}d`,
    algorithm: ALGORITHM,
  });
}

export const verifyAccessToken = (token) =>
  jwt.verify(token, env.JWT_ACCESS_SECRET, { algorithms: [ALGORITHM] });

export const verifyRefreshToken = (token) =>
  jwt.verify(token, env.JWT_REFRESH_SECRET, { algorithms: [ALGORITHM] });
