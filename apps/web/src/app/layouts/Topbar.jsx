import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuthStore, useLogout } from '@/features/auth';
import { humanize } from '@/lib/format';
import { Brand } from './Brand';

export function Topbar() {
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  return (
    <AppBar position="sticky" sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Toolbar sx={{ gap: 1.5 }}>
        <Box sx={{ display: { md: 'none' } }}>
          <Brand />
        </Box>
        <Box sx={{ flexGrow: 1 }} />
        <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' }, fontWeight: 500 }}>
          {user.name}
        </Typography>
        <Chip label={humanize(user.role)} color="primary" variant="outlined" />
        <Tooltip title="Sign out">
          <span>
            <IconButton
              aria-label="Sign out"
              onClick={() => logout.mutate()}
              disabled={logout.isPending}
            >
              {logout.isPending ? <CircularProgress size={20} /> : <LogoutIcon />}
            </IconButton>
          </span>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
