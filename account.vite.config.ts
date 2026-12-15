import { defineConfig } from 'vite';
import { svelte, vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
	root: 'account-src',
	base: '/account/',
	plugins: [svelte({ preprocess: vitePreprocess() })],
	resolve: {
		dedupe: ['svelte']
	},
	build: {
		outDir: '../account',
		emptyOutDir: true,
		assetsDir: 'assets'
	}
});
