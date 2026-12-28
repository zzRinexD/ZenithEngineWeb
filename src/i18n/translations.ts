/**
 * Idiomas de la web y textos de la landing.
 *
 * - `en` es el idioma principal y vive en la raíz (`/`).
 * - Cada idioma adicional vive bajo su prefijo (`/<código>/`) y su documentación
 *   en `/<código>/docs/`.
 * - Todos los diccionarios están tipados como `Translation` (`typeof es`), así
 *   que TypeScript obliga a que tengan exactamente las mismas claves.
 *
 * Para añadir un idioma: añádelo a `languages`, crea su diccionario en
 * `src/i18n/locales/`, regístralo en `translations`, añade su locale y labels
 * en `astro.config.mjs`, y crea sus páginas (`src/pages/<código>/index.astro`
 * + docs en `src/content/docs/<código>/`).
 */

import { pt } from './locales/pt';
import { fr } from './locales/fr';
import { it } from './locales/it';
import { de } from './locales/de';
import { ru } from './locales/ru';
import { pl } from './locales/pl';
import { ja } from './locales/ja';
import { zhHans } from './locales/zh-hans';
import { zhHant } from './locales/zh-hant';
import { ko } from './locales/ko';

export const languages = {
	en: {
		label: 'English',
		short: 'EN',
		htmlLang: 'en',
		base: '/',
		docs: '/docs/',
	},
	es: {
		label: 'Español',
		short: 'ES',
		htmlLang: 'es',
		base: '/es/',
		docs: '/es/docs/',
	},
	pt: {
		label: 'Português',
		short: 'PT',
		htmlLang: 'pt',
		base: '/pt/',
		docs: '/pt/docs/',
	},
	fr: {
		label: 'Français',
		short: 'FR',
		htmlLang: 'fr',
		base: '/fr/',
		docs: '/fr/docs/',
	},
	it: {
		label: 'Italiano',
		short: 'IT',
		htmlLang: 'it',
		base: '/it/',
		docs: '/it/docs/',
	},
	de: {
		label: 'Deutsch',
		short: 'DE',
		htmlLang: 'de',
		base: '/de/',
		docs: '/de/docs/',
	},
	ru: {
		label: 'Русский',
		short: 'RU',
		htmlLang: 'ru',
		base: '/ru/',
		docs: '/ru/docs/',
	},
	pl: {
		label: 'Polski',
		short: 'PL',
		htmlLang: 'pl',
		base: '/pl/',
		docs: '/pl/docs/',
	},
	ja: {
		label: '日本語',
		short: 'JA',
		htmlLang: 'ja',
		base: '/ja/',
		docs: '/ja/docs/',
	},
	'zh-hans': {
		label: '简体中文',
		short: '简中',
		htmlLang: 'zh-Hans',
		base: '/zh-hans/',
		docs: '/zh-hans/docs/',
	},
	'zh-hant': {
		label: '繁體中文',
		short: '繁中',
		htmlLang: 'zh-Hant',
		base: '/zh-hant/',
		docs: '/zh-hant/docs/',
	},
	ko: {
		label: '한국어',
		short: 'KO',
		htmlLang: 'ko',
		base: '/ko/',
		docs: '/ko/docs/',
	},
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

/** Sustituye marcadores `{clave}` de una plantilla. */
export function fmt(template: string, values: Record<string, string | number>): string {
	return template.replace(/\{(\w+)\}/g, (match, key: string) =>
		key in values ? String(values[key]) : match,
	);
}

const es = {
	size: '12,5 MB',
	skipLink: 'Saltar al contenido',
	meta: {
		title: 'Zenith Engine — Motor 3D en Rust y Vulkan',
		description:
			'Zenith Engine es un motor de juegos 3D ligero en Rust y Vulkan con editor en tiempo real, scripting Lua 5.4 aislado, física Rapier y exportación a un ejecutable independiente para Windows.',
		ogLocale: 'es_ES',
	},
	nav: {
		home: 'Zenith Engine — Inicio',
		mainLabel: 'Principal',
		features: 'Características',
		scripting: 'Scripting',
		gallery: 'Galería',
		docs: 'Documentación',
		download: 'Descargar',
		downloadAria: 'Descargar {v} para Windows',
		githubAria: 'Zenith Engine en GitHub',
		language: 'Idioma',
		menuOpen: 'Abrir menú de navegación',
		menuLabel: 'Navegación móvil',
		menuLanguage: 'Elegir idioma',
	},
	hero: {
		pillVersion: '{v} ya disponible',
		pillPlatform: 'Windows x64',
		titleBefore: 'Haz juegos, ',
		titleGrad: 'no pelees con el motor',
		titleAfter: '.',
		lead: 'De la idea al ejecutable: editor en tiempo real, scripting Lua, física y audio, todo en un motor rápido en Rust y Vulkan.',
		download: 'Descargar {v}',
		docs: 'Documentación',
		metaAria: 'Requisitos y características',
		meta: ['Windows x64 · {size}', 'Render Vulkan 1.3', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Editor de Zenith Engine',
		shotAlt:
			'Captura real del editor GameDitor: jerarquía de escena, Viewport con el plano en damero, dos cubos y el gizmo de la luz direccional, panel de Componentes y Explorador.',
		chipLeft: 'Sombras PCF · 32 taps',
		chipRight: 'Viewport en tiempo real · gizmos 3D',
	},
	stats: {
		aria: 'Zenith Engine en cifras',
		items: [
			{ value: '15', label: 'crates especializados en el workspace' },
			{ value: '128', label: 'decisiones técnicas documentadas' },
			{ value: '720+', label: 'tests automatizados en el motor' },
			{ value: '0', label: 'unsafe fuera de gn-rhi' },
		],
	},
	features: {
		eyebrow: 'Características',
		titleBefore: 'Todo lo esencial del motor, ',
		titleGrad: 'sin relleno',
		lead: 'Cada pieza está escrita en Rust seguro y vive en su propio crate. Un motor compacto, medido con tests y documentado decisión a decisión.',
		items: [
			{
				title: 'Render Vulkan 1.3 puro',
				text: 'RHI propio sobre ash con shaders WGSL compilados con naga. Sombras PCF de 32 taps, hasta 8 luces direccionales y caché de recursos por contenido.',
			},
			{
				title: 'Editor visual GameDitor',
				text: 'Jerarquía, Inspector con deshacer y rehacer, Viewport en tiempo real con gizmos 3D, Modo Play instantáneo y editor de código Lua integrado.',
			},
			{
				title: 'Scripting Lua 5.4 aislado',
				text: 'Una máquina de Lua por script con entorno enjaulado, permisos explícitos isolation y reach, y eventos de colisión, disparadores y UI.',
			},
			{
				title: 'Física 3D con Rapier',
				text: 'Colliders transformables, cuerpos dinámicos, disparadores y eventos completos de contacto: on_collision, on_trigger y sus salidas.',
			},
			{
				title: 'Audio 2D y direccional 3D',
				text: 'Reproducción con rodio, canales de audio, bucles, pausa y reanudación, volumen por canal y sonido posicionado desde Lua.',
			},
			{
				title: 'Exporta tu juego',
				text: 'Archivo → Exportar… empaqueta escena y assets junto a gn-runtime en un ejecutable independiente para Windows, sin editor ni dependencias.',
			},
		],
	},
	code: {
		eyebrow: 'Scripting',
		titleBefore: 'Lógica de juego en Lua, ',
		titleGrad: 'sin ceremonia',
		lead: 'Cada componente Script corre en su propia máquina de Lua 5.4 con su propio entorno. Tú decides qué comparte con los demás.',
		points: [
			{
				title: 'Permisos explícitos entre scripts',
				text: 'isolation(0..4) decide qué pueden leer, invocar o escribir otros scripts; reach(0..2) decide a quién puede llegar el tuyo.',
			},
			{
				title: 'Eventos del motor',
				text: 'on_collision, on_trigger, on_message y callbacks de ratón llegan al script dueño de la entidad, también con el Play en pausa.',
			},
			{
				title: 'Entorno enjaulado',
				text: 'Sin io, os, package ni debug, con límite de instrucciones por llamada y errores que solo desactivan la instancia rota.',
			},
			{
				title: 'API declarativa',
				text: 'entity, physics, input, audio, world, time, log y game: propiedades que se leen y escriben como tablas normales.',
			},
		],
		filename: 'jugador.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Ejemplo de script en Lua',
		sample: {
			header: '-- jugador.lua',
			commentIsolation: '-- otros scripts leen mis datos',
			commentReach: '-- respeto su aislamiento',
			triggerParam: 'otra',
			doorVar: 'puerta',
			target: 'Puerta',
			message: 'abrir',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: 'Galería',
		titleBefore: 'El editor y el renderer, ',
		titleGrad: 'sin retoques',
		lead: 'GameDitor en marcha y capturas generadas por el propio renderer en sus tests de regresión. Lo que ves es exactamente lo que dibuja Zenith Engine.',
		items: {
			editor: {
				title: 'GameDitor, el editor',
				caption:
					'Jerarquía de escena, Viewport en tiempo real con gizmos, panel de Componentes, Explorador de archivos y barra de Play, todo en una ventana.',
				alt: 'Captura real de GameDitor: jerarquía con Mundo, Plano, Cubo 1, Cubo 2, Luz direccional y Cámara; Viewport con el plano en damero, dos cubos y el gizmo de la luz, más los paneles de Componentes y Explorador.',
			},
			shadows: {
				title: 'Sombras dinámicas',
				caption:
					'Mapa de sombras PCF de 32 taps sobre un plano en damero con dos cubos a distinta altura.',
				alt: 'Plano en damero con dos cubos y sus sombras proyectadas sobre la rejilla.',
			},
			'two-lights': {
				title: 'Múltiples luces',
				caption:
					'Luz direccional principal y contraluz con su propia sombra, sumadas en el mismo frame.',
				alt: 'Escena en damero iluminada por dos luces direccionales con sombras independientes.',
			},
			'scene-hierarchy': {
				title: 'Jerarquía y rejilla infinita',
				caption:
					'Escena padre, hijo y nieto sobre la rejilla procedural que corta el rayo de cada píxel.',
				alt: 'Cubos en jerarquía sobre una rejilla que se extiende hasta el horizonte.',
			},
			texture: {
				title: 'Texturas y mipmaps',
				caption:
					'Modelo glTF texturizado con muestreo sRGB, mipmaps y caché de texturas en VRAM.',
				alt: 'Cubo texturizado con un patrón de damero y marcas rojas, visto en perspectiva.',
			},
		},
	},
	cta: {
		eyebrow: 'Empieza hoy',
		titleBefore: 'Prueba Zenith Engine ',
		titleGrad: '{v}',
		lead: 'Descarga el paquete para Windows x64, abre GameDitor y exporta tu primer juego con gn-runtime en un ejecutable independiente.',
		download: 'Descargar para Windows',
		github: 'Ver en GitHub',
		note: 'Requiere GPU con Vulkan 1.3 · Windows x64 · {size} · Código fuente en GitHub',
	},
	footer: {
		tagline: 'Un motor 3D ligero para crear y exportar tus juegos en Rust y Vulkan.',
		version: 'v{v}',
		product: 'Producto',
		downloads: 'Descargas',
		docs: 'Documentación',
		roadmap: 'Hoja de ruta',
		resources: 'Recursos',
		architecture: 'Arquitectura',
		decisions: 'Decisiones técnicas',
		community: 'Comunidad',
		releases: 'Releases',
		conventions: 'Convenciones del proyecto',
		copyright: '© {year} Zenith Engine. Hecho con Rust y Vulkan.',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};

export type Translation = typeof es;

const en: Translation = {
	size: '12.5 MB',
	skipLink: 'Skip to content',
	meta: {
		title: 'Zenith Engine — 3D game engine in Rust and Vulkan',
		description:
			'Zenith Engine is a lightweight 3D game engine in Rust and Vulkan with a real-time editor, isolated Lua 5.4 scripting, Rapier physics and standalone Windows export.',
		ogLocale: 'en_US',
	},
	nav: {
		home: 'Zenith Engine — Home',
		mainLabel: 'Main',
		features: 'Features',
		scripting: 'Scripting',
		gallery: 'Gallery',
		docs: 'Documentation',
		download: 'Download',
		downloadAria: 'Download {v} for Windows',
		githubAria: 'Zenith Engine on GitHub',
		language: 'Language',
		menuOpen: 'Open navigation menu',
		menuLabel: 'Mobile navigation',
		menuLanguage: 'Choose language',
	},
	hero: {
		pillVersion: '{v} is now available',
		pillPlatform: 'Windows x64',
		titleBefore: 'Make games, ',
		titleGrad: 'not engine plumbing',
		titleAfter: '.',
		lead: 'From idea to executable: a real-time editor, Lua scripting, physics and audio, all in one fast Rust + Vulkan engine.',
		download: 'Download {v}',
		docs: 'Documentation',
		metaAria: 'Requirements and features',
		meta: ['Windows x64 · {size}', 'Vulkan 1.3 rendering', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Zenith Engine Editor',
		shotAlt:
			'Real screenshot of the GameDitor editor: scene hierarchy, Viewport with the checkerboard plane, two cubes and the directional light gizmo, Components panel and Explorer.',
		chipLeft: 'PCF shadows · 32 taps',
		chipRight: 'Real-time Viewport · 3D gizmos',
	},
	stats: {
		aria: 'Zenith Engine in numbers',
		items: [
			{ value: '15', label: 'specialized crates in the workspace' },
			{ value: '128', label: 'documented technical decisions' },
			{ value: '720+', label: 'automated tests across the engine' },
			{ value: '0', label: 'unsafe outside gn-rhi' },
		],
	},
	features: {
		eyebrow: 'Features',
		titleBefore: 'All the engine essentials, ',
		titleGrad: 'zero filler',
		lead: 'Every piece is written in safe Rust and lives in its own crate. A compact engine, measured by tests and documented decision by decision.',
		items: [
			{
				title: 'Pure Vulkan 1.3 rendering',
				text: 'A custom RHI built on ash with WGSL shaders compiled through naga. 32-tap PCF shadows, up to 8 directional lights and content-keyed resource caches.',
			},
			{
				title: 'GameDitor visual editor',
				text: 'Scene hierarchy, Inspector with undo and redo, real-time Viewport with 3D gizmos, instant Play mode and a built-in Lua code editor.',
			},
			{
				title: 'Isolated Lua 5.4 scripting',
				text: 'One Lua VM per script with a sandboxed environment, explicit isolation and reach permissions, and collision, trigger and UI events.',
			},
			{
				title: '3D physics with Rapier',
				text: 'Transformable colliders, dynamic bodies, triggers and complete contact events: on_collision, on_trigger and their exit counterparts.',
			},
			{
				title: '2D and directional 3D audio',
				text: 'Playback with rodio, audio channels, loops, pause and resume, per-channel volume and positioned sound from Lua.',
			},
			{
				title: 'Ship your game',
				text: 'File → Export… bundles the scene and assets together with gn-runtime into a standalone Windows executable, with no editor or dependencies.',
			},
		],
	},
	code: {
		eyebrow: 'Scripting',
		titleBefore: 'Game logic in Lua, ',
		titleGrad: 'no ceremony',
		lead: 'Each Script component runs in its own Lua 5.4 VM with its own environment. You decide what it shares with the others.',
		points: [
			{
				title: 'Explicit permissions between scripts',
				text: 'isolation(0..4) decides what other scripts can read, invoke or write; reach(0..2) decides who your script can reach.',
			},
			{
				title: 'Engine events',
				text: 'on_collision, on_trigger, on_message and mouse callbacks reach the script that owns the entity, even while Play is paused.',
			},
			{
				title: 'Sandboxed environment',
				text: 'No io, os, package or debug, an instruction limit per call and errors that only disable the broken instance.',
			},
			{
				title: 'Declarative API',
				text: 'entity, physics, input, audio, world, time, log and game: properties you read and write like plain tables.',
			},
		],
		filename: 'player.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Sample Lua script',
		sample: {
			header: '-- player.lua',
			commentIsolation: '-- other scripts can read my data',
			commentReach: '-- I respect their isolation',
			triggerParam: 'other',
			doorVar: 'door',
			target: 'Door',
			message: 'open',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: 'Gallery',
		titleBefore: 'The editor and the renderer, ',
		titleGrad: 'untouched',
		lead: 'GameDitor at work and screenshots produced by the renderer itself during its regression tests. What you see is exactly what Zenith Engine draws.',
		items: {
			editor: {
				title: 'GameDitor, the editor',
				caption:
					'Scene hierarchy, real-time Viewport with gizmos, Components panel, file Explorer and Play bar, all in one window.',
				alt: 'Real screenshot of GameDitor: hierarchy with World, Plane, Cube 1, Cube 2, Directional light and Camera; Viewport with the checkerboard plane, two cubes and the light gizmo, plus the Components and Explorer panels.',
			},
			shadows: {
				title: 'Dynamic shadows',
				caption:
					'32-tap PCF shadow map on a checkerboard plane with two cubes at different heights.',
				alt: 'Checkerboard plane with two cubes and their shadows cast onto the grid.',
			},
			'two-lights': {
				title: 'Multiple lights',
				caption:
					'Main directional light and a backlight with its own shadow, added together in the same frame.',
				alt: 'Checkerboard scene lit by two directional lights with independent shadows.',
			},
			'scene-hierarchy': {
				title: 'Hierarchy and infinite grid',
				caption:
					'Parent, child and grandchild objects on the procedural grid that cuts each pixel ray.',
				alt: 'Hierarchy of cubes on a grid that stretches to the horizon.',
			},
			texture: {
				title: 'Textures and mipmaps',
				caption:
					'Textured glTF model with sRGB sampling, mipmaps and a texture cache in VRAM.',
				alt: 'Textured cube with a checkerboard pattern and red marks, seen in perspective.',
			},
		},
	},
	cta: {
		eyebrow: 'Start today',
		titleBefore: 'Try Zenith Engine ',
		titleGrad: '{v}',
		lead: 'Download the Windows x64 package, open GameDitor and export your first game with gn-runtime as a standalone executable.',
		download: 'Download for Windows',
		github: 'View on GitHub',
		note: 'Requires a Vulkan 1.3 GPU · Windows x64 · {size} · Source code on GitHub',
	},
	footer: {
		tagline: 'A lean 3D engine to build and ship your games in Rust and Vulkan.',
		version: 'v{v}',
		product: 'Product',
		downloads: 'Downloads',
		docs: 'Documentation',
		roadmap: 'Roadmap',
		resources: 'Resources',
		architecture: 'Architecture',
		decisions: 'Technical decisions',
		community: 'Community',
		releases: 'Releases',
		conventions: 'Project conventions',
		copyright: '© {year} Zenith Engine. Built with Rust and Vulkan.',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};

export const translations: Record<Lang, Translation> = {
	en,
	es,
	pt,
	fr,
	it,
	de,
	ru,
	pl,
	ja,
	'zh-hans': zhHans,
	'zh-hant': zhHant,
	ko,
};
