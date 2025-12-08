import type { QueryClientConfig } from '@tanstack/react-query';

const staleTime = 1000 * 60 * 5; // 5 minutes

export const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      staleTime: staleTime,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
};
