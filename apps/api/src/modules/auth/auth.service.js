import { ApiError } from '#core/errors/ApiError.js';
import { getTimingGuardHash, hashPassword, verifyPassword } from '#core/security/password.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '#core/security/tokens.js';
import { userService } from '#modules/users/user.service.js';

const SESSION_EXPIRED = 'Your session has expired. Please sign in again.';

const issueSession = (user) => ({
  user,
  accessToken: signAccessToken(user),
  refreshToken: signRefreshToken(user),
});

export const authService = {
  async register({ name, email, password, role }) {
    if (await userService.emailExists(email)) {
      throw ApiError.conflict('An account with this email already exists');
    }
    const user = await userService.create({
      name,
      email,
      role,
      passwordHash: await hashPassword(password),
    });
    return issueSession(user);
  },

  async login({ email, password }) {
    const user = await userService.findByEmailWithSecrets(email);
    const hash = user?.passwordHash ?? (await getTimingGuardHash());
    const valid = await verifyPassword(password, hash);
    if (!user || !valid) throw ApiError.unauthorized('Incorrect email or password');
    return issueSession(user);
  },

  async refresh(refreshToken) {
    if (!refreshToken) throw ApiError.unauthorized(SESSION_EXPIRED);

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw ApiError.unauthorized(SESSION_EXPIRED);
    }

    const user = await userService.findByIdWithTokenVersion(payload.sub);
    if (!user || user.tokenVersion !== payload.ver) throw ApiError.unauthorized(SESSION_EXPIRED);
    return issueSession(user);
  },

  /** Signs the user out on every device. A missing or bad token is not an error. */
  async logout(refreshToken) {
    if (!refreshToken) return;
    try {
      const { sub } = verifyRefreshToken(refreshToken);
      await userService.revokeSessions(sub);
    } catch {
      // already invalid: nothing to revoke
    }
  },
};
