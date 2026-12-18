import { ROLES } from '@ufit/shared/constants';

/**
 * Sign-in accounts for local development and demos. They share one password,
 * published in the README, so the demo seed only writes to a local database.
 */
export const DEMO_PASSWORD = 'Demo@12345';

export const demoCoach = {
  name: 'Demo Coach',
  email: 'demo.coach@ufit.local',
  role: ROLES.COACH,
};

/** Managed by the demo coach. */
export const demoClient = {
  name: 'Demo Client',
  email: 'demo.client@ufit.local',
  role: ROLES.CLIENT,
};
