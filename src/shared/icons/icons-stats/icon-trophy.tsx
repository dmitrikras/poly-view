import type { SVGProps } from 'react';
import { StrokeIcon } from './stroke-icon';

export const IconTrophy = (props: SVGProps<SVGSVGElement>) => (
	<StrokeIcon {...props}>
		<path d='M8 21h8' />
		<path d='M12 17v4' />
		<path d='M7 4h10v5a5 5 0 0 1-10 0z' />
		<path d='M7 6H4v1a3 3 0 0 0 3 3' />
		<path d='M17 6h3v1a3 3 0 0 1-3 3' />
	</StrokeIcon>
);
