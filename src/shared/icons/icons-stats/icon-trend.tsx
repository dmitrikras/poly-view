import type { SVGProps } from 'react';
import { StrokeIcon } from './stroke-icon';

export const IconTrend = (props: SVGProps<SVGSVGElement>) => (
	<StrokeIcon {...props}>
		<path d='M3 17l6-6 4 4 8-8' />
		<path d='M15 7h6v6' />
	</StrokeIcon>
);
