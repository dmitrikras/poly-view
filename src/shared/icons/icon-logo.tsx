import type { SVGProps } from 'react';

export const IconLogo = (props: SVGProps<SVGSVGElement>) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='32'
		height='32'
		viewBox='0 0 512 512'
		aria-hidden='true'
		{...props}
	>
		<rect width='512' height='512' rx='120' fill='var(--accent)' />
		<path
			d='M124 172L384 108V404L124 340Z'
			fill='none'
			stroke='#fff'
			strokeWidth='30'
			strokeLinejoin='round'
		/>
		<path d='M164 256L344 186V326Z' fill='#fff' />
	</svg>
);
