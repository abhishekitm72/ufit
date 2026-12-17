const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * '-createdAt,name' → { createdAt: -1, name: 1 }, keeping only sortable fields.
 * Never sort on a field the caller did not allow: it can leak hidden data
 * through ordering and forces unindexed scans.
 */
function parseSort(sortText, sortable) {
  const sort = {};
  for (const token of sortText.split(',')) {
    const trimmed = token.trim();
    const field = trimmed.replace(/^-/, '');
    if (field && sortable.includes(field)) sort[field] = trimmed.startsWith('-') ? -1 : 1;
  }
  return sort;
}

/**
 * Validated list params → Mongo query parts.
 * @param {{ page: number, limit: number, sort?: string, search?: string }} params
 * @param {{ searchFields?: string[], sortable?: string[], defaultSort?: string }} [options]
 */
export function buildListQuery(
  { page, limit, sort, search },
  { searchFields = [], sortable = [], defaultSort = '-createdAt' } = {},
) {
  const filter = {};
  if (search && searchFields.length > 0) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    filter.$or = searchFields.map((field) => ({ [field]: pattern }));
  }

  const allowed = [...new Set([...sortable, 'createdAt'])];
  const requested = sort ? parseSort(sort, allowed) : {};
  const sortSpec = Object.keys(requested).length > 0 ? requested : parseSort(defaultSort, allowed);

  return { filter, sort: sortSpec, skip: (page - 1) * limit, limit };
}

export function buildPageMeta({ page, limit }, total) {
  return { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) };
}
