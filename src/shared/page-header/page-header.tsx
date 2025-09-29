type PageHeaderProps = {
	title: string;
	subtitle: string;
};

export const PageHeader = ({ title, subtitle }: PageHeaderProps) => (
	<div className='mb-8 text-center'>
		<h2>{title}</h2>
		<p className='text-muted mt-2 min-h-[2lh] sm:min-h-0'>{subtitle}</p>
	</div>
);
