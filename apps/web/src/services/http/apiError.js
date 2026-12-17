/** Every failed request becomes one of these, whatever went wrong. */
export class ApiClientError extends Error {
  /**
   * @param {{ status: number, code: string, message: string, details?: Array<{location: string, path: string, message: string}> }} init
   */
  constructor({ status, code, message, details }) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

/** Axios error → ApiClientError, reading the API's error envelope when there is one. */
export function toApiClientError(error) {
  if (error instanceof ApiClientError) return error;

  const envelope = error?.response?.data?.error;
  if (envelope) return new ApiClientError({ status: error.response.status, ...envelope });

  if (error?.code === 'ECONNABORTED') {
    return new ApiClientError({
      status: 0,
      code: 'TIMEOUT',
      message: 'The server took too long to respond. Please try again.',
    });
  }

  return new ApiClientError({
    status: error?.response?.status ?? 0,
    code: 'NETWORK_ERROR',
    message: 'Could not reach the server. Check your connection and try again.',
  });
}
