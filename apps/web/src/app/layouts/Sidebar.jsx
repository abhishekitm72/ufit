import { NavLink } from 'react-router';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import { alpha } from '@mui/material/styles';
import { getNavItems } from '@/config/navigation';
import { useAuthStore } from '@/features/auth';
import { Brand } from './Brand';

// NavLink marks the current page with the `active` class
const activeItemSx = (theme) => ({
  '&.active': {
    color: 'primary.main',
    bgcolor: alpha(theme.palette.primary.main, 0.08),
    '& .MuiListItemIcon-root': { color: 'primary.main' },
  },
});

/** Desktop navigation. On small screens BottomNav takes over. */
export function Sidebar({ width }) {
  const role = useAuthStore((state) => state.user.role);

  return (
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: 'none', md: 'block' },
        width,
        flexShrink: 0,
        '& .MuiDrawer-paper': { width, boxSizing: 'border-box' },
      }}
    >
      <Toolbar>
        <Brand />
      </Toolbar>
      <List component="nav" aria-label="Main" sx={{ px: 1.5 }}>
        {getNavItems(role).map(({ label, to, icon: Icon, end }) => (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            end={end}
            sx={[{ borderRadius: 1, mb: 0.5 }, activeItemSx]}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <Icon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary={label} slotProps={{ primary: { sx: { fontWeight: 500 } } }} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
