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
			favicon: '/favicon.ico',
			head: [
				{
					tag: 'link',
					attrs: { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
				},
				{
					tag: 'link',
					attrs: { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
				},
			],
			// El español es el idioma raíz (sin prefijo); el inglés vive en /en/docs/...
			locales: {
				root: { label: 'Español', lang: 'es' },
				en: { label: 'English', lang: 'en' },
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
					translations: { en: 'Get started' },
					items: [
						{
							label: 'Documentación',
							translations: { en: 'Documentation' },
							slug: 'docs',
						},
					],
				},
			],
		}),
	],
});
