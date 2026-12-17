import { ApiError } from '#core/errors/ApiError.js';

export function notFound(req) {
  throw ApiError.notFound(`Route ${req.method} ${req.originalUrl}`);
}
