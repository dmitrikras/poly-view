import { useId } from 'react';
import type { SVGProps } from 'react';

export const IconFlagGb = (props: SVGProps<SVGSVGElement>) => {
	const clipId = useId();

	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='21'
			height='14'
			viewBox='0 0 60 30'
			preserveAspectRatio='xMidYMid slice'
			{...props}
		>
			<clipPath id={clipId}>
				<path d='M30,15h30v15zv15h-30zh-30v-15zv-15h30z' />
			</clipPath>
			<rect width='60' height='30' fill='#012169' />
			<path d='M0,0L60,30M60,0L0,30' stroke='#fff' strokeWidth='6' />
			<path
				d='M0,0L60,30M60,0L0,30'
				stroke='#C8102E'
				strokeWidth='4'
				clipPath={`url(#${CSS.escape(clipId)})`}
			/>
			<path d='M30,0v30M0,15h60' stroke='#fff' strokeWidth='10' />
			<path d='M30,0v30M0,15h60' stroke='#C8102E' strokeWidth='6' />
		</svg>
	);
};
