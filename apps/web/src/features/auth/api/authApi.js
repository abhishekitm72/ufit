import { http } from '@/services/http/httpClient';

// Auth calls must never trigger the 401 → refresh → retry loop themselves
const NO_REFRESH = { skipAuthRefresh: true };

export const authApi = {
  async login(credentials) {
    const { data } = await http.post('/auth/login', credentials, NO_REFRESH);
    return data.data;
  },
  async register(details) {
    const { data } = await http.post('/auth/register', details, NO_REFRESH);
    return data.data;
  },
  /** Uses the httpOnly refresh cookie; returns a new access token and the user. */
  async refresh() {
    const { data } = await http.post('/auth/refresh', null, NO_REFRESH);
    return data.data;
  },
  async logout() {
    await http.post('/auth/logout', null, NO_REFRESH);
  },
};
