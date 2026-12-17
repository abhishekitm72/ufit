import { env } from '#config/env.js';

export const REFRESH_COOKIE = 'ufit_rt';

const DAY_MS = 24 * 60 * 60 * 1000;

// Scoped to the auth routes so the cookie is never sent anywhere else.
// sameSite 'strict' assumes the web app and API share a site
// (same origin, or app.example.com + api.example.com).
const baseOptions = () => ({
  httpOnly: true,
  secure: env.isProduction,
  sameSite: 'strict',
  path: '/api/v1/auth',
});

export function setRefreshCookie(res, token) {
  res.cookie(REFRESH_COOKIE, token, {
    ...baseOptions(),
    maxAge: env.REFRESH_TOKEN_TTL_DAYS * DAY_MS,
  });
}

export function clearRefreshCookie(res) {
  res.clearCookie(REFRESH_COOKIE, baseOptions());
}
