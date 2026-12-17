import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import { ROLES } from '@ufit/shared/constants';
import { ROUTES } from './routes.js';

/**
 * Drives the sidebar and the mobile tab bar. Add a page here and it appears
 * in both, for the roles listed. `end` = active only on an exact path match.
 */
const NAV_ITEMS = Object.freeze([
  {
    label: 'Dashboard',
    to: ROUTES.DASHBOARD,
    icon: DashboardOutlinedIcon,
    roles: [ROLES.COACH, ROLES.CLIENT],
    end: true,
  },
  { label: 'Exercises', to: ROUTES.EXERCISES, icon: FitnessCenterIcon, roles: [ROLES.COACH] },
]);

export const getNavItems = (role) => NAV_ITEMS.filter((item) => item.roles.includes(role));
