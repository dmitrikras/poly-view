import type { SVGProps } from 'react';

export const IconSearch = (props: SVGProps<SVGSVGElement>) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		fill='none'
		stroke='currentColor'
		strokeWidth='1.75'
		strokeLinecap='round'
		strokeLinejoin='round'
		viewBox='0 0 16 16'
		aria-hidden='true'
		{...props}
	>
		<circle cx='7' cy='7' r='4.5' />
		<path d='m10.5 10.5 3 3' />
	</svg>
);
