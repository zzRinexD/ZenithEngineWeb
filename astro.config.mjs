// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://zenith-engine.vercel.app',
	integrations: [
		starlight({
			title: 'Zenith Engine',
			description:
				'Documentación de Zenith Engine: motor de juegos 3D ligero y de alto rendimiento en Rust y Vulkan.',
			logo: { src: './public/favicon.svg', alt: 'Zenith Engine' },
			favicon: '/favicon.svg',
			locales: {
				root: { label: 'Español', lang: 'es' },
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/zzRinexD/ZenithEngine',
				},
			],
			customCss: ['./src/styles/theme.css', './src/styles/docs-theme.css'],
			components: {
				ThemeProvider: './src/components/starlight/ThemeProvider.astro',
				ThemeSelect: './src/components/starlight/ThemeSelect.astro',
			},
			credits: false,
			sidebar: [
				{
					label: 'Empezar',
					items: [{ label: 'Documentación', slug: 'docs' }],
				},
			],
		}),
	],
});
