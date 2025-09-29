import { init, replayIntegration } from '@sentry/react';

export const SentryInit = () => {
	if (!import.meta.env.DEV) {
		return init({
			dsn: import.meta.env.VITE_SENTRY_DSN_KEY,
			integrations: [replayIntegration()],
			replaysSessionSampleRate: 1.0,
			replaysOnErrorSampleRate: 1.0
		});
	}
};
