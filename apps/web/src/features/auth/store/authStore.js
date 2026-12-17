import { create } from 'zustand';

export const AUTH_STATUS = Object.freeze({
  CHECKING: 'checking', // restoring the session on page load
  AUTHENTICATED: 'authenticated',
  GUEST: 'guest',
});

/**
 * The access token lives in memory only — never localStorage — so a script
 * injected into the page cannot read it. The refresh cookie restores it on reload.
 */
export const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  status: AUTH_STATUS.CHECKING,

  setSession: ({ user, accessToken }) =>
    set({ user, accessToken, status: AUTH_STATUS.AUTHENTICATED }),

  clearSession: () => set({ user: null, accessToken: null, status: AUTH_STATUS.GUEST }),
}));
