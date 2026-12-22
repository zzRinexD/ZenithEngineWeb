/**
 * Imágenes de la galería de la landing. Los textos (título, descripción y
 * alt) viven en `src/i18n/translations.ts` bajo `gallery.items.<id>`.
 *
 * Para añadir una captura: guarda la imagen en `public/screenshots/`, añade
 * aquí su entrada (las marcadas con `featured: true` ocupan todo el ancho) y
 * agrega sus textos en cada idioma.
 */
export type GalleryId = 'editor' | 'shadows' | 'two-lights' | 'scene-hierarchy' | 'texture';

export interface GalleryImage {
	id: GalleryId;
	src: string;
	width: number;
	height: number;
	featured?: boolean;
}

export const gallery: GalleryImage[] = [
	{
		id: 'editor',
		src: '/screenshots/editor-gameditor.webp',
		width: 1918,
		height: 992,
		featured: true,
	},
	{ id: 'shadows', src: '/screenshots/shadows.png', width: 900, height: 600 },
	{ id: 'two-lights', src: '/screenshots/two-lights.png', width: 900, height: 600 },
	{ id: 'scene-hierarchy', src: '/screenshots/scene-hierarchy.png', width: 900, height: 600 },
	{ id: 'texture', src: '/screenshots/texture.png', width: 900, height: 600 },
];
