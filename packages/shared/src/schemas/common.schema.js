import { z } from 'zod';
import { PAGINATION } from '../constants/http.js';

const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id');

export const idParamsSchema = z.object({ id: objectIdSchema });

/** Base query for every paginated list endpoint. Extend it per resource. */
export const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(PAGINATION.DEFAULT_PAGE),
  limit: z.coerce.number().int().min(1).max(PAGINATION.MAX_LIMIT).default(PAGINATION.DEFAULT_LIMIT),
  sort: z.string().trim().max(100).optional(),
  search: z.string().trim().max(100).optional(),
});

/** An untouched form field sends '' — store it as null. */
export const emptyToNull = (schema) =>
  z.preprocess((value) => (value === '' ? null : value), schema);

/** An empty query-string filter means "no filter". */
export const optionalQueryEnum = (values) =>
  z.preprocess((value) => (value === '' ? undefined : value), z.enum(values).optional());
