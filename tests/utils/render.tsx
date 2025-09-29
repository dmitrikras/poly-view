import type { ReactElement, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, renderHook } from '@testing-library/react';
import { GlobalContextProvider } from '@/context/global-context';

const createTestQueryClient = () =>
	new QueryClient({
		defaultOptions: {
			queries: { retry: false, gcTime: Infinity, staleTime: Infinity },
			mutations: { retry: false }
		}
	});

const createWrapper = (queryClient: QueryClient) =>
	function Providers({ children }: { children: ReactNode }) {
		return (
			<QueryClientProvider client={queryClient}>
				<GlobalContextProvider>{children}</GlobalContextProvider>
			</QueryClientProvider>
		);
	};

export const renderHookWithProviders = <Result, Props = undefined>(
	hook: (props: Props) => Result,
	options: { initialProps?: Props } = {}
) => {
	const queryClient = createTestQueryClient();

	return {
		...renderHook(hook, { wrapper: createWrapper(queryClient), ...options }),
		queryClient
	};
};

export const renderWithProviders = (ui: ReactElement) => {
	const queryClient = createTestQueryClient();

	return { ...render(ui, { wrapper: createWrapper(queryClient) }), queryClient };
};
