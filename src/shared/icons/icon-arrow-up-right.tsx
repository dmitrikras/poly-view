import type { SVGProps } from 'react';
import { cn } from '@/lib/utils/cn';

export const IconArrowUpRight = ({ className, ...props }: SVGProps<SVGSVGElement>) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 16 16'
		fill='currentColor'
		aria-hidden='true'
		className={cn('text-field-placeholder', className)}
		{...props}
	>
		<path d='M12.728 2.521a.75.75 0 0 1 .75.75v5.657a.751.751 0 0 1-1.5 0V5.083l-8.176 8.176a.75.75 0 0 1-1.061-1.06l8.176-8.177H7.07a.75.75 0 0 1 .001-1.5z' />
	</svg>
);
