import type { SVGProps } from 'react';

export const IconClose = (props: SVGProps<SVGSVGElement>) => (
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
		<path d='m4 4 8 8M12 4l-8 8' />
	</svg>
);
