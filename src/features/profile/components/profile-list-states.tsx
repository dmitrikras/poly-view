import { Skeleton } from '@heroui/react';

export const ProfileListSkeleton = ({ rows = 4 }: { rows?: number }) => (
	<div className='flex flex-col gap-2'>
		{Array.from({ length: rows }, (_, index) => (
			<Skeleton key={index} className='h-16 rounded-2xl' />
		))}
	</div>
);

export const ProfileListEmpty = ({ message }: { message: string }) => (
	<p className='text-muted py-10 text-center text-sm'>{message}</p>
);
