import type { SVGProps } from 'react';

export const IconComparison = (props: SVGProps<SVGSVGElement>) => (
	<svg
		width='24'
		height='24'
		viewBox='0 0 24 24'
		fill='none'
		stroke='#2e5cff'
		strokeWidth='2'
		{...props}
	>
		<path d='M16 3h5v5'></path>
		<path d='M8 3H3v5'></path>
		<path d='M21 3l-7 7'></path>
		<path d='M3 3l7 7'></path>
		<path d='M21 21l-7-7'></path>
		<path d='M3 21l7-7'></path>
	</svg>
);
