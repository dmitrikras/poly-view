import type { SVGProps } from 'react';
import { StrokeIcon } from './stroke-icon';

export const IconTarget = (props: SVGProps<SVGSVGElement>) => (
	<StrokeIcon {...props}>
		<circle cx='12' cy='12' r='9' />
		<circle cx='12' cy='12' r='5' />
		<circle cx='12' cy='12' r='1' />
	</StrokeIcon>
);
