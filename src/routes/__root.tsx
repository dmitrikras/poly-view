import { cn } from '@/lib/utils/cn';
import { createRootRoute, Outlet, Navigate, useLocation } from '@tanstack/react-router';
import { Header } from '@/layout/header';
import { Footer } from '@/layout/footer';
import { Navigation } from '@/layout/navigation';
import { SectionErrorBoundary } from '@/shared/error-boundary/section-error-boundary';
import { PolyBreakingNews } from '@/features/poly-breaking-news/poly-breaking-news';

export const Route = createRootRoute({
	component: Index,
	notFoundComponent: () => <Navigate to='/not-found' replace />
});

function Index() {
	const pathName = useLocation({
		select: (location) => location.pathname
	});

	const isHomePage = pathName === '/';
	const isNotFoundPage = pathName === '/not-found';

	return (
		<>
			{!isNotFoundPage && <Header />}
			{isHomePage && (
				<SectionErrorBoundary className='mx-auto my-2 max-w-245'>
					<PolyBreakingNews />
				</SectionErrorBoundary>
			)}
			<main
				className={cn(
					'main-container min-h-dvh relative mx-auto mt-5 flex w-full max-w-245 flex-col px-4 text-center sm:px-6 md:mt-12 md:px-8 lg:mt-20',
					{ 'flex-1': !isNotFoundPage }
				)}
			>
				<Outlet />
			</main>
			{!isNotFoundPage && <Navigation />}
			{!isNotFoundPage && <Footer />}
		</>
	);
}
