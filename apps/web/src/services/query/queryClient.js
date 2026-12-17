import { QueryClient } from '@tanstack/react-query';

/** Retry only what might succeed next time: network failures and server errors. */
const shouldRetry = (failureCount, error) => {
  const status = error?.status ?? 0;
  return (status === 0 || status >= 500) && failureCount < 2;
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: shouldRetry,
    },
    mutations: {
      retry: false,
    },
  },
});
