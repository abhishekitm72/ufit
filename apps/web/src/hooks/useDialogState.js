import { useCallback, useState } from 'react';

/**
 * Open state plus the item a dialog is about (the row to edit, the row to
 * delete). The item is kept while the dialog animates closed, so its title and
 * text don't change mid-fade.
 */
export function useDialogState() {
  const [state, setState] = useState({ open: false, item: null });
  const openWith = useCallback((item = null) => setState({ open: true, item }), []);
  const close = useCallback(() => setState((current) => ({ ...current, open: false })), []);
  return { open: state.open, item: state.item, openWith, close };
}
