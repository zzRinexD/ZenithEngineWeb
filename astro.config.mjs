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
			pagination: false,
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
						{
							label: 'What is Zenith Engine',
							translations: { es: 'Qué es Zenith Engine' },
							slug: 'docs/what-is-zenith-engine',
						},
						{
							label: 'Installation',
							translations: { es: 'Instalación' },
							slug: 'docs/installation',
						},
						{
							label: 'Visual Editor',
							translations: { es: 'El Editor Visual' },
							slug: 'docs/visual-editor',
						},
						{
							label: 'Scenes, Entities and Hierarchy',
							translations: { es: 'Escenas, Entidades y Jerarquía' },
							slug: 'docs/scenes-entities-hierarchy',
						},
						{
							label: '3D Models, Primitives and Textures',
							translations: { es: 'Modelos 3D, Primitivas y Texturas' },
							slug: 'docs/models-primitives-textures',
						},
						{
							label: '3D Physics and Collisions',
							translations: { es: 'Física 3D y Colisiones' },
							slug: 'docs/physics-collisions',
						},
						{
							label: '2D and Spatial 3D Audio',
							translations: { es: 'Audio 2D y Espacial 3D' },
							slug: 'docs/audio-2d-3d',
						},
						{
							label: 'Lua Scripting',
							translations: { es: 'Programación en Lua' },
							slug: 'docs/lua-scripting',
						},
						{
							label: 'Security and Communication between Scripts',
							translations: { es: 'Seguridad y Comunicación entre Scripts' },
							slug: 'docs/security-communication-scripts',
						},
						{
							label: 'User Interfaces',
							translations: { es: 'Interfaces de Usuario' },
							slug: 'docs/ui-interfaces',
						},
						{
							label: 'Lua Function Reference',
							translations: { es: 'Referencia de Funciones Lua' },
							slug: 'docs/lua-reference',
						},
						{
							label: 'Lua Variable Reference',
							translations: { es: 'Referencia de Variables Lua' },
							slug: 'docs/lua-variable-reference',
						},
						{
							label: 'Export and Distribution',
							translations: { es: 'Exportación y Distribución' },
							slug: 'docs/exportation-distribution',
						},
					],
				},
			],
		}),
	],
});
