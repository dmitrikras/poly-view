import { useCallback, useEffect, useState } from 'react';

export const useSticky = <Target extends HTMLElement>() => {
	const [element, setElement] = useState<Target | null>(null);
	const [stuck, setStuck] = useState(false);

	const ref = useCallback((node: Target | null) => setElement(node), []);

	useEffect(() => {
		if (!element) {
			return;
		}

		const update = () => {
			const style = getComputedStyle(element);
			const stickyTop = Number.parseFloat(style.top);

			setStuck(
				style.position === 'sticky' &&
					!Number.isNaN(stickyTop) &&
					window.scrollY > 0 &&
					element.getBoundingClientRect().top <= stickyTop + 0.5
			);
		};

		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);

		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	}, [element]);

	return { ref, stuck };
};
