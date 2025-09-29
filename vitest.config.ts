import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

export default mergeConfig(
	viteConfig,
	defineConfig({
		test: {
			environment: 'jsdom',
			env: {
				VITE_POLYMARKET_REF_CODE: 'jhndrm'
			},
			include: ['tests/**/*.test.{ts,tsx}'],
			setupFiles: ['tests/setup.ts'],
			restoreMocks: true,
			unstubGlobals: true,
			coverage: {
				provider: 'v8',
				include: ['src/**/*.{ts,tsx}'],
				exclude: ['src/routeTree.gen.ts', 'src/**/*.d.ts', 'src/app.tsx']
			}
		}
	})
);
