import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { AppDialog } from './AppDialog';

/**
 * Asks before a destructive action.
 * @param {{ open: boolean, title: string, message: string, confirmLabel?: string, onConfirm: () => void, onClose: () => void, isLoading?: boolean }} props
 */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  onConfirm,
  onClose,
  isLoading = false,
}) {
  return (
    <AppDialog
      open={open}
      onClose={onClose}
      title={title}
      maxWidth="xs"
      actions={
        <>
          <Button color="inherit" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button variant="contained" color="error" onClick={onConfirm} loading={isLoading}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <Typography variant="body2" color="text.secondary">
        {message}
      </Typography>
    </AppDialog>
  );
}
