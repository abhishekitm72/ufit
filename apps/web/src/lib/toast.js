import { create } from 'zustand';

/**
 * One toast at a time (Material guidance: a new one replaces the old).
 * `open` flips separately from `current` so the text stays put while the
 * toast animates out.
 */
export const useToastStore = create((set) => ({
  current: null,
  open: false,
  show: (severity, message) => set({ current: { id: Date.now(), severity, message }, open: true }),
  dismiss: () => set({ open: false }),
}));

/** Call from anywhere, including outside React. Rendered by <Toaster />. */
export const toast = {
  success: (message) => useToastStore.getState().show('success', message),
  error: (message) => useToastStore.getState().show('error', message),
};
