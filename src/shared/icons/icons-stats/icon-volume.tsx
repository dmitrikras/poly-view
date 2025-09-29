import type { SVGProps } from 'react';
import { StrokeIcon } from './stroke-icon';

export const IconVolume = (props: SVGProps<SVGSVGElement>) => (
	<StrokeIcon {...props}>
		<path d='M4 20V10' />
		<path d='M10 20V4' />
		<path d='M16 20v-7' />
		<path d='M22 20H2' />
	</StrokeIcon>
);
