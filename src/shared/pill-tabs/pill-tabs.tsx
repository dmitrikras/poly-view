import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Tabs } from '@heroui/react';
import { cn } from '@/lib/utils/cn';
import { isOneOf } from '@/lib/utils/guards';

type PillTabsProps<T extends string> = {
	items: ReadonlyArray<T>;
	selected: T;
	onChange: (key: T) => void;
	label: string;
	renderItem: (key: T) => ReactNode;
	scrollable?: boolean;
	variant?: 'default' | 'compact';
	className?: string;
};

type IndicatorStyle = CSSProperties & Record<`--selected-tab-${string}`, string>;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const scrollTabIntoView = (wrapper: HTMLElement, tab: HTMLElement) => {
	const start = tab.offsetLeft;
	const end = start + tab.offsetWidth;
	const viewStart = wrapper.scrollLeft;
	const viewEnd = viewStart + wrapper.clientWidth;

	if (start >= viewStart && end <= viewEnd) {
		return;
	}

	wrapper.scrollTo({
		left: start < viewStart ? start - 8 : end - wrapper.clientWidth + 8,
		behavior: prefersReducedMotion() ? 'auto' : 'smooth'
	});
};

const PillIndicator = ({ selected, scrollable }: { selected: string; scrollable: boolean }) => {
	const indicatorRef = useRef<HTMLSpanElement>(null);
	const [style, setStyle] = useState<IndicatorStyle | null>(null);
	const hasMeasured = useRef(false);

	useLayoutEffect(() => {
		const wrapper = indicatorRef.current?.parentElement;
		const list = wrapper?.querySelector<HTMLElement>('.tabs__list');

		if (!list || !wrapper) {
			return;
		}

		const findTab = () => list.querySelector<HTMLElement>(`[data-key="${CSS.escape(selected)}"]`);

		const measure = () => {
			const tab = findTab();

			if (!tab) {
				return;
			}

			setStyle({
				'--selected-tab-left': `${tab.offsetLeft}px`,
				'--selected-tab-top': `${tab.offsetTop}px`,
				'--selected-tab-width': `${tab.offsetWidth}px`,
				'--selected-tab-height': `${tab.offsetHeight}px`,
				...(hasMeasured.current ? {} : { transitionDuration: '0s' })
			});
			hasMeasured.current = true;
		};

		measure();

		const tab = findTab();
		if (scrollable && tab) {
			scrollTabIntoView(wrapper, tab);
		}

		const observer = new ResizeObserver(measure);
		observer.observe(list);
		for (const child of list.children) {
			observer.observe(child);
		}

		let isActive = true;
		void document.fonts?.ready.then(() => isActive && measure());

		return () => {
			isActive = false;
			observer.disconnect();
		};
	}, [selected, scrollable]);

	return (
		<span
			ref={indicatorRef}
			aria-hidden
			className={cn('tabs__indicator', { invisible: !style })}
			style={style ?? undefined}
		/>
	);
};

export const PillTabs = <T extends string>({
	items,
	selected,
	onChange,
	label,
	renderItem,
	scrollable = false,
	variant = 'default',
	className
}: PillTabsProps<T>) => {
	return (
		<Tabs
			className={cn(
				'pill-tabs',
				{ 'pill-tabs--scroll': scrollable, 'pill-tabs--compact': variant === 'compact' },
				className
			)}
			selectedKey={selected}
			onSelectionChange={(key) => isOneOf(items, key) && onChange(key)}
		>
			<Tabs.ListWrapper>
				<Tabs.List aria-label={label}>
					{items.map((item) => (
						<Tabs.Tab key={item} id={item} className='group gap-1.5 whitespace-nowrap capitalize'>
							{renderItem(item)}
						</Tabs.Tab>
					))}
				</Tabs.List>
				<PillIndicator selected={selected} scrollable={scrollable} />
			</Tabs.ListWrapper>
		</Tabs>
	);
};
