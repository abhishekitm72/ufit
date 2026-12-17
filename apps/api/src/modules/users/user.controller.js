import { sendSuccess } from '#core/http/response.js';
import { userService } from './user.service.js';

export const userController = {
  async me(req, res) {
    sendSuccess(res, await userService.getById(req.user.id));
  },
};
