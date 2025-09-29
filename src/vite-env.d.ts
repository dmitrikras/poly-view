/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly VITE_SENTRY_DSN_KEY?: string;
	readonly VITE_POLYMARKET_GAMMA_API_URL: string;
	readonly VITE_POLYMARKET_DATA_V2_API_URL: string;
	readonly VITE_DEFILLAMA_API_URL: string;
	readonly VITE_POLYMARKET_REF_CODE: string;
	readonly VITE_POSTHOG_KEY?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
