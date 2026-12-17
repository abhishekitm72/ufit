import { Outlet } from 'react-router';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import { Brand } from './Brand';

/** Centered card for sign-in and sign-up. */
export function AuthLayout() {
  return (
    <Stack
      component="main"
      sx={{ minHeight: '100dvh', alignItems: 'center', justifyContent: 'center', px: 2, py: 5 }}
    >
      <Brand />
      <Card sx={{ mt: 3, width: '100%', maxWidth: 440 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Outlet />
        </CardContent>
      </Card>
    </Stack>
  );
}
