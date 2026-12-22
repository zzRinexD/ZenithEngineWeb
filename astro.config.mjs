// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://zenith-engine.vercel.app',
	// Oculta la barra flotante de Astro en `astro dev` (no existe en el build).
	devToolbar: { enabled: false },
	integrations: [
		starlight({
			title: 'Zenith Engine',
			description:
				'Zenith Engine documentation: a lightweight, high-performance 3D game engine built in Rust and Vulkan.',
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
			// El inglés es el idioma raíz (sin prefijo); el español vive en /es/docs/...
			locales: {
				root: { label: 'English', lang: 'en' },
				es: { label: 'Español', lang: 'es' },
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
					label: 'Get started',
					translations: { es: 'Empezar' },
					items: [
						{
							label: 'Documentation',
							translations: { es: 'Documentación' },
							slug: 'docs',
						},
					],
				},
			],
		}),
	],
});
