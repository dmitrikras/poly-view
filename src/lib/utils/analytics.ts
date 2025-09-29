import posthog from 'posthog-js';

let isInitialized = false;

export const initAnalytics = () => {
	const key = import.meta.env.VITE_POSTHOG_KEY;

	if (isInitialized || !key) {
		return;
	}

	posthog.init(key, {
		api_host: 'https://eu.i.posthog.com',
		defaults: '2025-05-24',
		person_profiles: 'identified_only'
	});

	isInitialized = true;
};

type AnalyticsEvents = {
	nav_page_clicked: {
		page: string;
		to: string;
		location: 'header' | 'mobile_nav';
		from_path: string;
	};
	wallet_searched: {
		address: string;
		method: 'address_input' | 'autocomplete' | 'top_trader_button';
		from_path: string;
	};
};

export const track = <E extends keyof AnalyticsEvents>(
	event: E,
	properties: AnalyticsEvents[E]
) => {
	if (!isInitialized) {
		return;
	}

	posthog.capture(event, properties);
};
