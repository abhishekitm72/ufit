import { http } from './httpClient';

/**
 * Standard REST calls for one API resource, unwrapped from the response envelope.
 * @param {string} basePath  e.g. '/exercises'
 */
export function createResourceApi(basePath) {
  return {
    /** @returns {Promise<{ items: object[], meta: { page: number, limit: number, total: number, totalPages: number } }>} */
    async list(params) {
      const { data } = await http.get(basePath, { params });
      return { items: data.data, meta: data.meta };
    },
    async create(body) {
      const { data } = await http.post(basePath, body);
      return data.data;
    },
    async update(id, body) {
      const { data } = await http.patch(`${basePath}/${id}`, body);
      return data.data;
    },
    async remove(id) {
      await http.delete(`${basePath}/${id}`);
    },
  };
}
