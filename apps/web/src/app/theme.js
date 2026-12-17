import { createTheme } from '@mui/material/styles';

/**
 * Design tokens — the one place the app's look is defined. Components read
 * colours, radius and type from the theme (sx="primary.main", "text.secondary",
 * "divider" …) and never hard-code them, so a re-theme or dark mode is a change
 * to this file only.
 */
export const theme = createTheme({
  palette: {
    primary: { main: '#059669', light: '#10b981', dark: '#047857', contrastText: '#ffffff' },
    background: { default: '#f6f7f9', paper: '#ffffff' },
    text: { primary: '#111827', secondary: '#4b5563' },
    divider: '#e3e6ea',
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily:
      "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    h4: { fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.01em' },
    h5: { fontSize: '1.25rem', fontWeight: 600 },
    h6: { fontSize: '1rem', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiChip: { defaultProps: { size: 'small' } },
    MuiTextField: { defaultProps: { fullWidth: true, size: 'small' } },
    MuiAppBar: { defaultProps: { color: 'inherit', elevation: 0 } },
    MuiTableCell: {
      styleOverrides: {
        head: ({ theme }) => ({
          fontWeight: 600,
          color: theme.palette.text.secondary,
          backgroundColor: theme.palette.grey[50],
          whiteSpace: 'nowrap',
        }),
      },
    },
  },
});
