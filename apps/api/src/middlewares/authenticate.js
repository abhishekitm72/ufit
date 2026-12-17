import { ApiError } from '#core/errors/ApiError.js';
import { verifyAccessToken } from '#core/security/tokens.js';

/** Requires a valid access token and puts `{ id, role, coachId }` on `req.user`. */
export function authenticate(req, _res, next) {
  const [scheme, token] = (req.get('authorization') ?? '').split(' ');
  if (scheme !== 'Bearer' || !token) throw ApiError.unauthorized();

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch {
    throw ApiError.unauthorized('Your session has expired. Please sign in again.');
  }

  req.user = { id: payload.sub, role: payload.role, coachId: payload.coachId ?? null };
  next();
}
