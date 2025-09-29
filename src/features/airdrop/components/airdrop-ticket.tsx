import type { ReactNode, Ref } from 'react';
import { cn } from '@/lib/utils/cn';

type AirdropTicketProps = {
	label: string;
	stub: ReactNode;
	stubClassName: string;
	ref?: Ref<HTMLElement>;
	children: ReactNode;
};

export const AirdropTicket = ({
	label,
	stub,
	stubClassName,
	ref,
	children
}: AirdropTicketProps) => (
	<article
		ref={ref}
		aria-label={label}
		className='bg-surface relative flex w-full flex-col overflow-hidden rounded-4xl md:flex-row'
	>
		<div
			className={cn(
				'relative flex shrink-0 flex-col justify-between gap-6 border-b-2 border-dashed border-current/20 p-6 md:w-64 md:border-r-2 md:border-b-0 md:p-8',
				stubClassName
			)}
		>
			{stub}
			<span
				aria-hidden='true'
				className='bg-background absolute -bottom-3 -left-3 size-6 rounded-full md:-top-3 md:-right-3 md:bottom-auto md:left-auto'
			/>
			<span
				aria-hidden='true'
				className='bg-background absolute -right-3 -bottom-3 size-6 rounded-full'
			/>
		</div>

		<div className='flex min-w-0 flex-1 flex-col gap-6 p-6 md:p-8'>{children}</div>
	</article>
);
