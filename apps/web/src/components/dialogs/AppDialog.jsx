import { useId } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

/**
 * MUI Dialog with the app's standard frame: title, close button, content,
 * optional actions. Content unmounts when closed, so forms start fresh.
 *
 * @param {{ open: boolean, onClose: () => void, title: string, maxWidth?: 'xs'|'sm'|'md', actions?: import('react').ReactNode, children: import('react').ReactNode }} props
 */
export function AppDialog({ open, onClose, title, maxWidth = 'sm', actions, children }) {
  const titleId = useId();

  return (
    <Dialog open={open} onClose={onClose} maxWidth={maxWidth} fullWidth aria-labelledby={titleId}>
      <DialogTitle id={titleId} sx={{ pr: 7 }}>
        {title}
      </DialogTitle>
      <IconButton
        aria-label="Close"
        onClick={onClose}
        sx={{ position: 'absolute', top: 12, right: 12 }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent dividers>{children}</DialogContent>
      {actions && <DialogActions sx={{ px: 3, py: 2 }}>{actions}</DialogActions>}
    </Dialog>
  );
}
