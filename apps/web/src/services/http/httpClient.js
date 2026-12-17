import axios from 'axios';
import { env } from '@/config/env';
import { toApiClientError } from './apiError';

/**
 * Auth is plugged in from outside (features/auth/session.js) so this layer
 * never imports a feature.
 */
const authHandlers = {
  getAccessToken: () => null,
  refreshSession: null,
  onSessionExpired: () => {},
};

export function registerAuthHandlers(handlers) {
  Object.assign(authHandlers, handlers);
}

export const http = axios.create({
  baseURL: env.apiUrl,
  withCredentials: true,
  timeout: 15_000,
});

http.interceptors.request.use((config) => {
  const token = authHandlers.getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Many requests can fail with 401 at once; they all wait on one refresh.
let refreshInFlight = null;

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const shouldRefresh =
      error.response?.status === 401 &&
      original &&
      !original._retried &&
      !original.skipAuthRefresh &&
      authHandlers.refreshSession;

    if (shouldRefresh) {
      original._retried = true;
      try {
        refreshInFlight ??= authHandlers.refreshSession().finally(() => {
          refreshInFlight = null;
        });
        await refreshInFlight;
        return http(original);
      } catch {
        authHandlers.onSessionExpired();
      }
    }

    return Promise.reject(toApiClientError(error));
  },
);
