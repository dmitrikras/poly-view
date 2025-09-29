import type { SVGProps } from 'react';

export const IconProfile = (props: SVGProps<SVGSVGElement>) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='24'
		height='24'
		viewBox='0 0 24 24'
		fill='none'
		stroke='var(--field-placeholder)'
		strokeWidth='0.75'
		strokeLinecap='round'
		strokeLinejoin='round'
		className='lucide lucide-circle-user-round preview-icon'
		{...props}
	>
		<path d='M17.925 20.056a6 6 0 0 0-11.851.001' />
		<circle cx='12' cy='11' r='4' />
		<circle cx='12' cy='12' r='10' />
	</svg>
);
