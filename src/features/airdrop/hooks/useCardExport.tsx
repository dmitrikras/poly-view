import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { useTranslation } from 'react-i18next';

export const useCardExport = (fileName: string) => {
	const { t } = useTranslation();
	const cardRef = useRef<HTMLElement>(null);
	const [isDownloading, setIsDownloading] = useState(false);
	const [message, setMessage] = useState('');

	const download = async () => {
		if (!cardRef.current || isDownloading) {
			return;
		}

		setIsDownloading(true);
		setMessage('');

		try {
			await document.fonts.ready;

			const image = await toPng(cardRef.current, {
				canvasWidth: 1200,
				canvasHeight: 630,
				pixelRatio: 2
			});

			const link = document.createElement('a');
			link.download = `${fileName}.png`;
			link.href = image;
			document.body.append(link);
			link.click();
			link.remove();
		} catch {
			setMessage(t('shareCard.exportError'));
		} finally {
			setIsDownloading(false);
		}
	};

	return { cardRef, isDownloading, message, download };
};
