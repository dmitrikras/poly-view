import type { SVGProps } from 'react';
import { StrokeIcon } from './stroke-icon';

export const IconWallet = (props: SVGProps<SVGSVGElement>) => (
	<StrokeIcon {...props}>
		<rect x='3' y='6' width='18' height='14' rx='2.5' />
		<path d='M3 10h18' />
		<path d='M16 15h2' />
		<path d='M7 6V4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V6' />
	</StrokeIcon>
);
