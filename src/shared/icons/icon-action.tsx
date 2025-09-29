import type { SVGProps } from 'react';

interface IconActionProps extends SVGProps<SVGSVGElement> {
	copy?: boolean;
}

export const IconAction = (props: IconActionProps) => (
	<svg
		aria-hidden='true'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='1.8'
		strokeLinecap='round'
		strokeLinejoin='round'
		className='size-4 shrink-0'
		{...props}
	>
		{props?.copy ? (
			<>
				<rect x='9' y='9' width='12' height='12' rx='2' />
				<path d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' />
			</>
		) : (
			<path d='M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4' />
		)}
	</svg>
);
