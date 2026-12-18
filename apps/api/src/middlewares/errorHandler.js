import mongoose from 'mongoose';
import { ERROR_CODES } from '@ufit/shared/constants';
import { ApiError } from '#core/errors/ApiError.js';

/** Maps known library errors to ApiErrors; anything unknown becomes a 500. */
function normalise(err) {
  if (err instanceof ApiError) return err;

  if (err instanceof mongoose.Error.ValidationError) {
    const details = Object.values(err.errors).map((e) => ({
      location: 'body',
      path: e.path,
      message: e.message,
    }));
    return ApiError.validation(details);
  }
  if (err instanceof mongoose.Error.MongooseServerSelectionError) {
    return ApiError.serviceUnavailable();
  }
  if (err instanceof mongoose.Error.CastError) {
    return ApiError.badRequest(`Invalid value for ${err.path}`);
  }
  if (err?.code === 11000) {
    const field = Object.keys(err.keyValue ?? {})[0] ?? 'value';
    return ApiError.conflict(`That ${field} is already in use`);
  }
  if (err?.type === 'entity.parse.failed') {
    return ApiError.badRequest('Request body is not valid JSON');
  }
  if (err?.type === 'entity.too.large') {
    return new ApiError(413, 'Request body is too large', { code: ERROR_CODES.BAD_REQUEST });
  }
  return null;
}

// Express recognises error handlers by their four arguments.
export function errorHandler(err, req, res, _next) {
  const error = normalise(err) ?? ApiError.internal();

  if (error.statusCode >= 500) {
    req.log?.error({ err }, 'Request failed');
  }

  res.status(error.statusCode).json({
    success: false,
    error: {
      code: error.code,
      message: error.message,
      ...(error.details && { details: error.details }),
    },
  });
}
