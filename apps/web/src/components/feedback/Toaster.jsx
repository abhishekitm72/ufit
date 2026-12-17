import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { useToastStore } from '@/lib/toast';

const AUTO_HIDE_MS = 4000;

/** Renders whatever `toast.success()` / `toast.error()` last asked for. Mount once. */
export function Toaster() {
  const current = useToastStore((state) => state.current);
  const open = useToastStore((state) => state.open);
  const dismiss = useToastStore((state) => state.dismiss);

  if (!current) return null;

  return (
    <Snackbar
      key={current.id}
      open={open}
      autoHideDuration={AUTO_HIDE_MS}
      onClose={(_event, reason) => reason !== 'clickaway' && dismiss()}
      // Material's bottom placement keeps the top bar usable; on phones it clears the tab bar.
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      sx={{ bottom: { xs: 80, md: 24 } }}
    >
      <Alert severity={current.severity} variant="filled" onClose={dismiss} sx={{ width: '100%' }}>
        {current.message}
      </Alert>
    </Snackbar>
  );
}
