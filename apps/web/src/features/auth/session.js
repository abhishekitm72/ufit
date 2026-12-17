import { registerAuthHandlers } from '@/services/http/httpClient';
import { queryClient } from '@/services/query/queryClient';
import { authApi } from './api/authApi';
import { useAuthStore } from './store/authStore';

let restoring = null;

/**
 * Connects the HTTP client to the auth store, then tries to restore the
 * session from the refresh cookie. Call once, before the first render.
 */
export function initSession() {
  const { setSession, clearSession } = useAuthStore.getState();

  registerAuthHandlers({
    getAccessToken: () => useAuthStore.getState().accessToken,
    refreshSession: async () => setSession(await authApi.refresh()),
    onSessionExpired: () => {
      clearSession();
      queryClient.clear();
    },
  });

  restoring ??= authApi.refresh().then(setSession, clearSession);
  return restoring;
}
