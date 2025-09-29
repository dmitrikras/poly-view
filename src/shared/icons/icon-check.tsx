import type { SVGProps } from 'react';

export const IconCheck = (props: SVGProps<SVGSVGElement>) => (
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
		<path d='m3.5 8.5 3 3 6-7' />
	</svg>
);
