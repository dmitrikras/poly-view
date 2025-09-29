import type { SVGProps } from 'react';

export const IconProfileNotFound = (props: SVGProps<SVGSVGElement>) => (
	<svg
		width='64'
		height='64'
		viewBox='0 0 24 24'
		fill='none'
		stroke='var(--focus)'
		strokeWidth='1.5'
		{...props}
	>
		<circle cx='11' cy='11' r='8'></circle>
		<path d='m21 21-4.3-4.3'></path>
	</svg>
);
