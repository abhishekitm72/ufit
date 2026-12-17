import { Link as RouterLink } from 'react-router';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

/**
 * Full-screen message for 404s and crashes.
 * @param {{ code?: string, title: string, description: string, homeHref: string }} props
 */
export function StatusPage({ code, title, description, homeHref }) {
  return (
    <Stack
      component="main"
      sx={{
        minHeight: '100dvh',
        px: 3,
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      {code && (
        <Typography variant="overline" color="primary" sx={{ fontWeight: 700 }}>
          {code}
        </Typography>
      )}
      <Typography variant="h4" component="h1">
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 440 }}>
        {description}
      </Typography>
      <Button component={RouterLink} to={homeHref} variant="contained" sx={{ mt: 3 }}>
        Go to dashboard
      </Button>
    </Stack>
  );
}
