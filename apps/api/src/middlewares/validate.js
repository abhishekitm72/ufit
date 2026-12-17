import { ApiError } from '#core/errors/ApiError.js';

const LOCATIONS = ['params', 'query', 'body'];

/**
 * Validates request parts against Zod schemas and stores the parsed values on
 * `req.validated` (Express 5 makes `req.query` read-only, and handlers should
 * only ever read parsed data anyway).
 *
 * @param {{ params?: import('zod').ZodType, query?: import('zod').ZodType, body?: import('zod').ZodType }} schemas
 */
export const validate = (schemas) => (req, _res, next) => {
  const validated = {};
  const details = [];

  for (const location of LOCATIONS) {
    const schema = schemas[location];
    if (!schema) continue;

    const result = schema.safeParse(req[location] ?? {});
    if (result.success) {
      validated[location] = result.data;
    } else {
      for (const issue of result.error.issues) {
        details.push({ location, path: issue.path.join('.'), message: issue.message });
      }
    }
  }

  if (details.length > 0) throw ApiError.validation(details);
  req.validated = validated;
  next();
};
