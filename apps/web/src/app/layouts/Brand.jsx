import { Link as RouterLink } from 'react-router';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { env } from '@/config/env';
import { ROUTES } from '@/config/routes';

export function Brand() {
  return (
    <Link
      component={RouterLink}
      to={ROUTES.DASHBOARD}
      underline="none"
      color="inherit"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}
    >
      <Box component="img" src="/favicon.svg" alt="" sx={{ width: 28, height: 28 }} />
      <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
        {env.appName}
      </Typography>
    </Link>
  );
}
