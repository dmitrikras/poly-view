import { useState } from 'react';
import { Avatar as HeroAvatar } from '@heroui/react';
import { cn } from '@/lib/utils/cn';

const randomInt = (min: number, max: number): number =>
	Math.floor(Math.random() * (max - min + 1)) + min;

const randomColor = () => `hsl(${randomInt(0, 359)} 75% ${randomInt(30, 80)}%)`;

const createGradient = () => ({
	backgroundColor: randomColor(),

	backgroundImage: Array.from({ length: 4 }, () => {
		const x = randomInt(0, 100);
		const y = randomInt(0, 100);

		return `radial-gradient(at ${x}% ${y}%,${randomColor()} 0px, transparent 80%)`;
	}).join(', ')
});

export const Avatar = ({
	imgUrl = '',
	size = 'md',
	className
}: {
	imgUrl?: string | undefined;
	size?: 'lg' | 'md' | 'sm';
	className?: string;
}) => {
	const [gradient] = useState(createGradient);

	return (
		<HeroAvatar className={cn('mr-2 rounded-full', className)} size={size}>
			{!!imgUrl && <HeroAvatar.Image loading='eager' src={imgUrl} />}
			<HeroAvatar.Fallback style={gradient} />
		</HeroAvatar>
	);
};
