import { createCrudService } from '#core/db/createCrudService.js';
import { User } from './user.model.js';

export const userService = {
  ...createCrudService(User, { resourceName: 'User' }),

  /** Includes the password hash and token version, which are hidden by default. */
  findByEmailWithSecrets(email) {
    return User.findOne({ email }).select('+passwordHash +tokenVersion');
  },

  findByIdWithTokenVersion(id) {
    return User.findById(id).select('+tokenVersion');
  },

  emailExists(email) {
    return User.exists({ email });
  },

  revokeSessions(id) {
    return User.updateOne({ _id: id }, { $inc: { tokenVersion: 1 } });
  },
};
