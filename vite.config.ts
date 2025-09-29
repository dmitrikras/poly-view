import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
	plugins: [
		tanstackRouter({
			target: 'react',
			autoCodeSplitting: true
		}),
		react(),
		tailwindcss(),
		tsconfigPaths()
	],
	build: {
		target: 'es2020',
		emptyOutDir: true,
		minify: 'esbuild',
		chunkSizeWarningLimit: 600
	},
	server: {
		port: 3000
	}
});
