import { useCallback, useEffect, useRef, useState } from 'react';

type UseInfiniteScrollOptions = {
	onLoadMore: () => void;
	enabled: boolean;
	rootMargin?: string;
};

export const useInfiniteScroll = <Target extends HTMLElement>({
	onLoadMore,
	enabled,
	rootMargin = '400px'
}: UseInfiniteScrollOptions) => {
	const [element, setElement] = useState<Target | null>(null);
	const onLoadMoreRef = useRef(onLoadMore);

	onLoadMoreRef.current = onLoadMore;

	const ref = useCallback((node: Target | null) => setElement(node), []);

	useEffect(() => {
		if (!element || !enabled) {
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => entry?.isIntersecting && onLoadMoreRef.current(),
			{ rootMargin }
		);

		observer.observe(element);

		return () => observer.disconnect();
	}, [element, enabled, rootMargin]);

	return ref;
};
