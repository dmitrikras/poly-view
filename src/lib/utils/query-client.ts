import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			gcTime: 10_000,
			refetchOnMount: false,
			refetchOnReconnect: false,
			refetchOnWindowFocus: true,
			retry: false,
			staleTime: 10_000
		}
	}
});
