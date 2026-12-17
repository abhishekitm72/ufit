import { Outlet } from 'react-router';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { BottomNav } from './BottomNav';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

const SIDEBAR_WIDTH = 240;

/** Shell for signed-in pages: sidebar on desktop, tab bar on phones. */
export function AppLayout() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
      <Sidebar width={SIDEBAR_WIDTH} />
      <Box
        sx={{
          flexGrow: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          pb: { xs: 9, md: 0 }, // room for the bottom tab bar
        }}
      >
        <Topbar />
        <Container component="main" maxWidth="lg" sx={{ flexGrow: 1, py: { xs: 3, md: 4 } }}>
          <Outlet />
        </Container>
      </Box>
      <BottomNav />
    </Box>
  );
}
