import { ApiError } from '#core/errors/ApiError.js';

/**
 * Allows only the given roles. Use after `authenticate`.
 * @param {...string} roles  values from ROLES in @ufit/shared
 */
export const authorize =
  (...roles) =>
  (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) throw ApiError.forbidden();
    next();
  };
