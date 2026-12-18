import { ERROR_CODES } from '@ufit/shared/constants';

/**
 * An error that is safe to show the client. Throw it anywhere in a request;
 * middlewares/errorHandler.js turns it into the error envelope.
 */
export class ApiError extends Error {
  /**
   * @param {number} statusCode
   * @param {string} message      shown to the user
   * @param {{ code?: string, details?: unknown }} [extra]
   */
  constructor(statusCode, message, { code = ERROR_CODES.INTERNAL_ERROR, details } = {}) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }

  static badRequest(message = 'Bad request') {
    return new ApiError(400, message, { code: ERROR_CODES.BAD_REQUEST });
  }

  static validation(details, message = 'Some fields need attention') {
    return new ApiError(400, message, { code: ERROR_CODES.VALIDATION_ERROR, details });
  }

  static unauthorized(message = 'Please sign in to continue') {
    return new ApiError(401, message, { code: ERROR_CODES.UNAUTHORIZED });
  }

  static forbidden(message = 'You do not have permission to do this') {
    return new ApiError(403, message, { code: ERROR_CODES.FORBIDDEN });
  }

  static notFound(resource = 'Resource') {
    return new ApiError(404, `${resource} not found`, { code: ERROR_CODES.NOT_FOUND });
  }

  static conflict(message) {
    return new ApiError(409, message, { code: ERROR_CODES.CONFLICT });
  }

  static tooManyRequests(message = 'Too many attempts. Please wait a few minutes and try again.') {
    return new ApiError(429, message, { code: ERROR_CODES.TOO_MANY_REQUESTS });
  }

  static internal(message = 'Something went wrong on our side. Please try again.') {
    return new ApiError(500, message, { code: ERROR_CODES.INTERNAL_ERROR });
  }

  static serviceUnavailable(message = 'UFit is temporarily unavailable. Please try again soon.') {
    return new ApiError(503, message, { code: ERROR_CODES.SERVICE_UNAVAILABLE });
  }
}
