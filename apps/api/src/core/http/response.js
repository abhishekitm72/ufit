/**
 * The one success envelope every endpoint uses:
 *   { success: true, data, meta? }
 * Errors use { success: false, error: { code, message, details? } } (see errorHandler).
 */
export function sendSuccess(res, data, { status = 200, meta } = {}) {
  return res.status(status).json({ success: true, data, ...(meta && { meta }) });
}

export const sendCreated = (res, data) => sendSuccess(res, data, { status: 201 });

export const sendNoContent = (res) => res.status(204).end();
