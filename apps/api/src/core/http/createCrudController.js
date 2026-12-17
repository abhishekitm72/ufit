import { sendCreated, sendNoContent, sendSuccess } from './response.js';

/**
 * Standard list / get / create / update / remove handlers over a CRUD service.
 * Express 5 forwards rejected promises to the error handler, so no try/catch
 * or asyncHandler wrapper is needed.
 *
 * @param {ReturnType<import('#core/db/createCrudService.js').createCrudService>} service
 * @param {object} [hooks]
 * @param {(req: import('express').Request, access: 'read' | 'write') => object} [hooks.scope]
 *   Restricts which rows the current user can see or change.
 * @param {(req: import('express').Request) => object} [hooks.prepareCreate]
 *   Builds the document to insert, e.g. to stamp the owner.
 */
export function createCrudController(service, hooks = {}) {
  const { scope = () => ({}), prepareCreate = (req) => req.validated.body } = hooks;

  return {
    async list(req, res) {
      const { items, meta } = await service.list(req.validated.query, scope(req, 'read'));
      sendSuccess(res, items, { meta });
    },

    async getById(req, res) {
      sendSuccess(res, await service.getById(req.validated.params.id, scope(req, 'read')));
    },

    async create(req, res) {
      sendCreated(res, await service.create(prepareCreate(req)));
    },

    async update(req, res) {
      const { id } = req.validated.params;
      sendSuccess(res, await service.updateById(id, req.validated.body, scope(req, 'write')));
    },

    async remove(req, res) {
      await service.deleteById(req.validated.params.id, scope(req, 'write'));
      sendNoContent(res);
    },
  };
}
