import { keepPreviousData, QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 🧠 Your global defaults for all useQuery hooks
      staleTime: Infinity, // Never becomes stale
      gcTime: 30 * 60 * 1000, // Keep cache for 30 minutes
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      refetchOnReconnect: false,
      retry: 1,
      networkMode: "online",
      placeholderData: keepPreviousData,
    },
    mutations: {
      // Optional global mutation defaults
      networkMode: "online",
      retry: 0,
    },
  },
});
