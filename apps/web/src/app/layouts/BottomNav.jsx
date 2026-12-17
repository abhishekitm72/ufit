import { Link as RouterLink, matchPath, useLocation } from 'react-router';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Paper from '@mui/material/Paper';
import { getNavItems } from '@/config/navigation';
import { useAuthStore } from '@/features/auth';

/** Phone navigation: a tab bar within thumb reach, from the same config as the sidebar. */
export function BottomNav() {
  const role = useAuthStore((state) => state.user.role);
  const { pathname } = useLocation();
  const items = getNavItems(role);
  const active = items.find(({ to, end }) => matchPath({ path: to, end }, pathname))?.to ?? false;

  return (
    <Paper
      component="nav"
      aria-label="Main"
      elevation={3}
      sx={{
        display: { md: 'none' },
        position: 'fixed',
        insetInline: 0,
        bottom: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        pb: 'env(safe-area-inset-bottom)',
      }}
    >
      <BottomNavigation value={active} showLabels>
        {items.map(({ label, to, icon: Icon }) => (
          <BottomNavigationAction
            key={to}
            component={RouterLink}
            to={to}
            value={to}
            label={label}
            icon={<Icon />}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
