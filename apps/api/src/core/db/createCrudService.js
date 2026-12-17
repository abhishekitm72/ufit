import { ApiError } from '#core/errors/ApiError.js';
import { buildListQuery, buildPageMeta } from '#core/query/buildListQuery.js';

/** Combines filters without letting one `$or` overwrite another. */
function mergeFilters(...filters) {
  const nonEmpty = filters.filter((f) => f && Object.keys(f).length > 0);
  if (nonEmpty.length === 0) return {};
  if (nonEmpty.length === 1) return nonEmpty[0];
  return { $and: nonEmpty };
}

/**
 * Generic data access for one Mongoose model. Every method takes an optional
 * `scope` filter so callers can restrict rows (e.g. to the current coach)
 * without the service knowing about users or roles.
 *
 * @param {import('mongoose').Model} Model
 * @param {{ resourceName?: string, searchFields?: string[], sortable?: string[], defaultSort?: string }} [options]
 */
export function createCrudService(Model, options = {}) {
  const { resourceName = Model.modelName, ...queryOptions } = options;

  const findOneOrThrow = async (query) => {
    const doc = await query;
    if (!doc) throw ApiError.notFound(resourceName);
    return doc;
  };

  return {
    async list(params, scope = {}) {
      const { filter, sort, skip, limit } = buildListQuery(params, queryOptions);
      const where = mergeFilters(scope, filter);
      const [items, total] = await Promise.all([
        Model.find(where).sort(sort).skip(skip).limit(limit),
        Model.countDocuments(where),
      ]);
      return { items, meta: buildPageMeta(params, total) };
    },

    getById(id, scope = {}) {
      return findOneOrThrow(Model.findOne(mergeFilters({ _id: id }, scope)));
    },

    create(data) {
      return Model.create(data);
    },

    updateById(id, data, scope = {}) {
      return findOneOrThrow(
        Model.findOneAndUpdate(mergeFilters({ _id: id }, scope), data, {
          returnDocument: 'after',
          runValidators: true,
        }),
      );
    },

    deleteById(id, scope = {}) {
      return findOneOrThrow(Model.findOneAndDelete(mergeFilters({ _id: id }, scope)));
    },
  };
}
