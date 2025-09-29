import type { SVGProps } from 'react';
import { StrokeIcon } from './stroke-icon';

export const IconSpark = (props: SVGProps<SVGSVGElement>) => (
	<StrokeIcon {...props}>
		<path d='M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4z' />
	</StrokeIcon>
);
