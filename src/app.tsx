import { Profiler, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@sentry/react';

import { queryClient } from '@/lib/utils/query-client';
import { GlobalContextProvider } from '@/context/global-context';
import { SentryInit } from '@/services/sentry/sentry';
import { initAnalytics } from '@/lib/utils/analytics';
import { RouteError } from '@/shared/error-boundary/route-error';
import { AppErrorFallback } from '@/shared/error-boundary/app-error-fallback';
import { routeTree } from './routeTree.gen';
import '@/services/i18n/index';
import '@/styles/globals.css';

export const router = createRouter({
	routeTree,
	notFoundMode: 'root',
	defaultErrorComponent: RouteError
});

declare module '@tanstack/react-router' {
	interface Register {
		router: typeof router;
	}
}

window.__TANSTACK_QUERY_CLIENT__ = queryClient;

SentryInit();
initAnalytics();

const rootElement = document.getElementById('root');

if (!rootElement) {
	throw new Error('Root element #root not found');
}

const root = createRoot(rootElement);

const App = () => {
	return (
		<ErrorBoundary fallback={<AppErrorFallback />}>
			<Profiler id='poly-view' onRender={() => {}}>
				<QueryClientProvider client={queryClient}>
					<GlobalContextProvider>
						<Suspense fallback={null}>
							<RouterProvider router={router} />
						</Suspense>
					</GlobalContextProvider>
				</QueryClientProvider>
			</Profiler>
		</ErrorBoundary>
	);
};

root.render(<App />);
