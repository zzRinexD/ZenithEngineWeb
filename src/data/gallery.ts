/**
 * Galería de la landing. Para reemplazar una captura o añadir nuevas
 * (p. ej. del editor), edita esta lista y guarda la imagen en
 * `public/screenshots/`. El grid se adapta solo a cualquier cantidad.
 * Las entradas con `featured: true` ocupan todo el ancho de la galería.
 */
export interface GalleryItem {
	src: string;
	title: string;
	caption: string;
	alt: string;
	width: number;
	height: number;
	featured?: boolean;
}

export const gallery: GalleryItem[] = [
	{
		src: '/screenshots/editor-gameditor.webp',
		title: 'GameDitor, el editor',
		caption:
			'Jerarquía de escena, Viewport en tiempo real con gizmos, panel de Componentes, Explorador de archivos y barra de Play, todo en una ventana.',
		alt: 'Captura real de GameDitor: jerarquía con Mundo, Plano, Cubo 1, Cubo 2, Luz direccional y Cámara; Viewport con el plano en damero, dos cubos y el gizmo de la luz, más los paneles de Componentes y Explorador.',
		width: 1918,
		height: 992,
		featured: true,
	},
	{
		src: '/screenshots/shadows.png',
		title: 'Sombras dinámicas',
		caption:
			'Mapa de sombras PCF de 32 taps sobre un plano en damero con dos cubos a distinta altura.',
		alt: 'Plano en damero con dos cubos y sus sombras proyectadas sobre la rejilla.',
		width: 900,
		height: 600,
	},
	{
		src: '/screenshots/two-lights.png',
		title: 'Múltiples luces',
		caption:
			'Luz direccional principal y contraluz con su propia sombra, sumadas en el mismo frame.',
		alt: 'Escena en damero iluminada por dos luces direccionales con sombras independientes.',
		width: 900,
		height: 600,
	},
	{
		src: '/screenshots/scene-hierarchy.png',
		title: 'Jerarquía y rejilla infinita',
		caption:
			'Escena padre, hijo y nieto sobre la rejilla procedural que corta el rayo de cada píxel.',
		alt: 'Cubos en jerarquía sobre una rejilla que se extiende hasta el horizonte.',
		width: 900,
		height: 600,
	},
	{
		src: '/screenshots/texture.png',
		title: 'Texturas y mipmaps',
		caption:
			'Modelo glTF texturizado con muestreo sRGB, mipmaps y caché de texturas en VRAM.',
		alt: 'Cubo texturizado con un patrón de damero y marcas rojas, visto en perspectiva.',
		width: 900,
		height: 600,
	},
];
