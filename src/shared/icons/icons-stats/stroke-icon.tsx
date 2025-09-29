import type { ReactNode, SVGProps } from 'react';

export const StrokeIcon = ({
	children,
	...props
}: SVGProps<SVGSVGElement> & { children: ReactNode }) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='20'
		height='20'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='1.75'
		strokeLinecap='round'
		strokeLinejoin='round'
		aria-hidden='true'
		{...props}
	>
		{children}
	</svg>
);
