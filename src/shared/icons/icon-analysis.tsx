import type { SVGProps } from 'react';

export const IconAnalysis = (props: SVGProps<SVGSVGElement>) => (
	<svg
		width='24'
		height='24'
		viewBox='0 0 24 24'
		fill='none'
		stroke='#2e5cff'
		strokeWidth='2'
		{...props}
	>
		<path d='M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7'></path>
		<path d='M16 19h6'></path>
		<path d='M19 16l3 3-3 3'></path>
	</svg>
);
