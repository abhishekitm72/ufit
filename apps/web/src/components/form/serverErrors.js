const FALLBACK_MESSAGE = 'Something went wrong. Please try again.';

/**
 * Puts API validation errors on the matching fields; anything that doesn't
 * map to a field is shown as a form-level error.
 *
 * @param {import('react-hook-form').UseFormReturn} form
 * @param {import('@/services/http/apiError').ApiClientError} error
 */
export function applyServerErrors(form, error) {
  const fieldNames = new Set(Object.keys(form.getValues()));
  let placedOnField = false;

  for (const detail of error?.details ?? []) {
    const name = detail.path?.split('.')[0];
    if (detail.location === 'body' && fieldNames.has(name)) {
      form.setError(name, { type: 'server', message: detail.message });
      placedOnField = true;
    }
  }

  if (!placedOnField) {
    form.setError('root.server', { type: 'server', message: error?.message ?? FALLBACK_MESSAGE });
  }
}
