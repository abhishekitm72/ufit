import { sendCreated, sendNoContent, sendSuccess } from '#core/http/response.js';
import { clearRefreshCookie, REFRESH_COOKIE, setRefreshCookie } from './auth.cookies.js';
import { authService } from './auth.service.js';

/** The refresh token goes in the cookie only; the body carries the access token. */
const respondWithSession = (res, { user, accessToken, refreshToken }, send = sendSuccess) => {
  setRefreshCookie(res, refreshToken);
  send(res, { user, accessToken });
};

export const authController = {
  async register(req, res) {
    respondWithSession(res, await authService.register(req.validated.body), sendCreated);
  },

  async login(req, res) {
    respondWithSession(res, await authService.login(req.validated.body));
  },

  async refresh(req, res) {
    respondWithSession(res, await authService.refresh(req.cookies[REFRESH_COOKIE]));
  },

  async logout(req, res) {
    await authService.logout(req.cookies[REFRESH_COOKIE]);
    clearRefreshCookie(res);
    sendNoContent(res);
  },
};
