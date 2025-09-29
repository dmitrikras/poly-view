import { createLazyFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { TERMS_EFFECTIVE_DATE, TERMS_SECTIONS } from '@/features/terms/terms-content';
import { DEVELOPER_X_URL } from '@/lib/constants';

export const Route = createLazyFileRoute('/terms')({
	component: Terms
});

function Terms() {
	const { t, i18n } = useTranslation();
	const effectiveDate = new Intl.DateTimeFormat(i18n.language, {
		month: 'long',
		year: 'numeric'
	}).format(new Date(TERMS_EFFECTIVE_DATE));

	return (
		<article className='mx-auto w-full max-w-2xl text-left'>
			<header className='mb-10'>
				<h2>{t('terms.title')}</h2>
				<p className='text-muted mt-3 text-sm'>{t('terms.lastUpdated', { date: effectiveDate })}</p>
				{!i18n.language.startsWith('en') && (
					<p className='text-muted mt-2 text-sm'>{t('terms.englishOnly')}</p>
				)}
			</header>

			<div className='flex flex-col gap-8'>
				{TERMS_SECTIONS.map(({ id, title, paragraphs }) => (
					<section key={id} id={id} aria-labelledby={`${id}-title`}>
						<h4 id={`${id}-title`} className='mb-3'>
							{title}
						</h4>
						{paragraphs.map((paragraph) => (
							<p
								key={paragraph.slice(0, 24)}
								className='text-foreground/80 mb-3 leading-relaxed font-sans tracking-normal font-normal'
							>
								{paragraph}
							</p>
						))}
					</section>
				))}

				<section id='contact' aria-labelledby='contact-title'>
					<h4 id='contact-title' className='mb-3'>
						Contact
					</h4>
					<p className='text-foreground/80 leading-relaxed font-sans tracking-normal font-normal'>
						Questions about these terms? Message the developer on{' '}
						<a
							href={DEVELOPER_X_URL}
							target='_blank'
							rel='noopener noreferrer'
							className='text-accent underline underline-offset-2 font-sans tracking-normal'
						>
							X
						</a>
						.
					</p>
				</section>
			</div>
		</article>
	);
}
