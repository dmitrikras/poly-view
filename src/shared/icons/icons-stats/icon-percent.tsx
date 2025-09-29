import type { SVGProps } from 'react';
import { StrokeIcon } from './stroke-icon';

export const IconPercent = (props: SVGProps<SVGSVGElement>) => (
	<StrokeIcon {...props}>
		<path d='M19 5 5 19' />
		<circle cx='7' cy='7' r='2.5' />
		<circle cx='17' cy='17' r='2.5' />
	</StrokeIcon>
);
