import { describe, expect, it } from 'vitest';
import { buildListQuery, buildPageMeta } from '#core/query/buildListQuery.js';

const options = { searchFields: ['name', 'description'], sortable: ['name', 'createdAt'] };

describe('buildListQuery', () => {
  it('turns page and limit into skip and limit', () => {
    expect(buildListQuery({ page: 3, limit: 20 }, options)).toMatchObject({ skip: 40, limit: 20 });
  });

  it('searches the configured fields, case-insensitively, with regex characters escaped', () => {
    const { filter } = buildListQuery({ page: 1, limit: 20, search: 'push-up (wide)' }, options);
    expect(filter.$or).toHaveLength(2);
    const pattern = filter.$or[0].name;
    expect(pattern.flags).toContain('i');
    expect(pattern.test('Push-up (wide) hold')).toBe(true);
    expect(pattern.test('push-up wide')).toBe(false);
  });

  it('parses a sort string and drops fields that are not sortable', () => {
    const { sort } = buildListQuery(
      { page: 1, limit: 20, sort: '-createdAt,name,password' },
      options,
    );
    expect(sort).toEqual({ createdAt: -1, name: 1 });
  });

  it('falls back to the default sort', () => {
    const { sort } = buildListQuery({ page: 1, limit: 20 }, { ...options, defaultSort: 'name' });
    expect(sort).toEqual({ name: 1 });
  });
});

describe('buildPageMeta', () => {
  it('reports totals and page count', () => {
    expect(buildPageMeta({ page: 2, limit: 20 }, 45)).toEqual({
      page: 2,
      limit: 20,
      total: 45,
      totalPages: 3,
    });
  });

  it('reports at least one page when empty', () => {
    expect(buildPageMeta({ page: 1, limit: 20 }, 0).totalPages).toBe(1);
  });
});
