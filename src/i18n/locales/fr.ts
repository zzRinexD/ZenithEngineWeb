import type { Translation } from '../translations';

export const fr: Translation = {
	size: '12,5 Mo',
	skipLink: 'Aller au contenu',
	meta: {
		title: 'Zenith Engine — Moteur 3D en Rust et Vulkan',
		description:
			'Zenith Engine est un moteur de jeu 3D léger en Rust et Vulkan avec éditeur en temps réel, scripting Lua 5.4 isolé, physique Rapier et export en exécutable autonome pour Windows.',
		ogLocale: 'fr_FR',
	},
	nav: {
		home: 'Zenith Engine — Accueil',
		mainLabel: 'Principal',
		features: 'Fonctionnalités',
		scripting: 'Scripting',
		gallery: 'Galerie',
		docs: 'Documentation',
		download: 'Télécharger',
		downloadAria: 'Télécharger {v} pour Windows',
		githubAria: 'Zenith Engine sur GitHub',
		language: 'Langue',
		menuOpen: 'Ouvrir le menu de navigation',
		menuLabel: 'Navigation mobile',
		menuLanguage: 'Choisir la langue',
	},
	hero: {
		pillVersion: '{v} est disponible',
		pillPlatform: 'Windows x64',
		titleBefore: 'Créez des jeux, ',
		titleGrad: 'pas de la plomberie moteur',
		titleAfter: '.',
		lead: "De l'idée à l'exécutable : éditeur en temps réel, scripting Lua, physique et audio, le tout dans un moteur rapide en Rust et Vulkan.",
		download: 'Télécharger {v}',
		docs: 'Documentation',
		metaAria: 'Configuration requise et fonctionnalités',
		meta: ['Windows x64 · {size}', 'Rendu Vulkan 1.3', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Éditeur de Zenith Engine',
		shotAlt:
			"Capture réelle de l'éditeur GameDitor : hiérarchie de scène, Viewport avec le plan en damier, deux cubes et le gizmo de la lumière directionnelle, panneau Composants et Explorateur.",
		chipLeft: 'Ombres PCF · 32 taps',
		chipRight: 'Viewport en temps réel · gizmos 3D',
	},
	stats: {
		aria: 'Zenith Engine en chiffres',
		items: [
			{ value: '15', label: 'crates spécialisés dans le workspace' },
			{ value: '128', label: 'décisions techniques documentées' },
			{ value: '720+', label: 'tests automatisés dans le moteur' },
			{ value: '0', label: 'unsafe en dehors de gn-rhi' },
		],
	},
	features: {
		eyebrow: 'Fonctionnalités',
		titleBefore: "Tout l'essentiel du moteur, ",
		titleGrad: 'sans remplissage',
		lead: 'Chaque pièce est écrite en Rust sûr et vit dans son propre crate. Un moteur compact, mesuré par les tests et documenté décision par décision.',
		items: [
			{
				title: 'Rendu Vulkan 1.3 pur',
				text: "RHI maison sur ash avec shaders WGSL compilés par naga. Ombres PCF 32 taps, jusqu'à 8 lumières directionnelles et cache de ressources par contenu.",
			},
			{
				title: 'Éditeur visuel GameDitor',
				text: 'Hiérarchie, Inspecteur avec annuler et rétablir, Viewport temps réel avec gizmos 3D, mode Play instantané et éditeur de code Lua intégré.',
			},
			{
				title: 'Scripting Lua 5.4 isolé',
				text: "Une VM Lua par script avec environnement sandboxé, permissions explicites isolation et reach, et événements de collision, de déclencheur et d'interface.",
			},
			{
				title: 'Physique 3D avec Rapier',
				text: 'Colliders transformables, corps dynamiques, déclencheurs et événements de contact complets : on_collision, on_trigger et leurs sorties.',
			},
			{
				title: 'Audio 2D et directionnel 3D',
				text: 'Lecture avec rodio, canaux audio, boucles, pause et reprise, volume par canal et son positionné depuis Lua.',
			},
			{
				title: 'Exportez votre jeu',
				text: 'Fichier → Exporter… empaquette la scène et les assets avec gn-runtime dans un exécutable Windows autonome, sans éditeur ni dépendances.',
			},
		],
	},
	code: {
		eyebrow: 'Scripting',
		titleBefore: 'La logique de jeu en Lua, ',
		titleGrad: 'sans cérémonie',
		lead: 'Chaque composant Script tourne dans sa propre VM Lua 5.4 avec son propre environnement. Vous décidez ce qu’il partage avec les autres.',
		points: [
			{
				title: 'Permissions explicites entre scripts',
				text: 'isolation(0..4) décide ce que les autres scripts peuvent lire, invoquer ou écrire ; reach(0..2) décide qui votre script peut atteindre.',
			},
			{
				title: 'Événements du moteur',
				text: "on_collision, on_trigger, on_message et les callbacks souris arrivent au script propriétaire de l'entité, même Play en pause.",
			},
			{
				title: 'Environnement sandboxé',
				text: "Pas de io, os, package ni debug, une limite d'instructions par appel et des erreurs qui ne désactivent que l'instance cassée.",
			},
			{
				title: 'API déclarative',
				text: "entity, physics, input, audio, world, time, log et game : des propriétés qui se lisent et s'écrivent comme des tables ordinaires.",
			},
		],
		filename: 'joueur.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Exemple de script Lua',
		sample: {
			header: '-- joueur.lua',
			commentIsolation: '-- les autres scripts lisent mes données',
			commentReach: '-- je respecte leur isolation',
			triggerParam: 'autre',
			doorVar: 'porte',
			target: 'Porte',
			message: 'ouvrir',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: 'Galerie',
		titleBefore: "L'éditeur et le moteur de rendu, ",
		titleGrad: 'sans retouches',
		lead: 'GameDitor en action et captures produites par le moteur de rendu lui-même lors de ses tests de régression. Ce que vous voyez est exactement ce que Zenith Engine dessine.',
		items: {
			editor: {
				title: "GameDitor, l'éditeur",
				caption:
					'Hiérarchie de scène, Viewport temps réel avec gizmos, panneau Composants, Explorateur de fichiers et barre de Play, le tout dans une fenêtre.',
				alt: 'Capture réelle de GameDitor : hiérarchie avec Monde, Plan, Cube 1, Cube 2, Lumière directionnelle et Caméra ; Viewport avec le plan en damier, deux cubes et le gizmo de lumière, plus les panneaux Composants et Explorateur.',
			},
			shadows: {
				title: 'Ombres dynamiques',
				caption:
					'Shadow map PCF 32 taps sur un plan en damier avec deux cubes à des hauteurs différentes.',
				alt: 'Plan en damier avec deux cubes et leurs ombres projetées sur la grille.',
			},
			'two-lights': {
				title: 'Lumières multiples',
				caption:
					'Lumière directionnelle principale et contre-jour avec sa propre ombre, additionnées dans la même frame.',
				alt: 'Scène en damier éclairée par deux lumières directionnelles avec ombres indépendantes.',
			},
			'scene-hierarchy': {
				title: 'Hiérarchie et grille infinie',
				caption:
					'Scène parent, enfant et petit-enfant sur la grille procédurale qui coupe le rayon de chaque pixel.',
				alt: "Cubes en hiérarchie sur une grille qui s'étend jusqu'à l'horizon.",
			},
			texture: {
				title: 'Textures et mipmaps',
				caption:
					'Modèle glTF texturé avec échantillonnage sRGB, mipmaps et cache de textures en VRAM.',
				alt: 'Cube texturé avec un motif en damier et des repères rouges, vu en perspective.',
			},
		},
	},
	cta: {
		eyebrow: "Commencez aujourd'hui",
		titleBefore: 'Essayez Zenith Engine ',
		titleGrad: '{v}',
		lead: 'Téléchargez le paquet Windows x64, ouvrez GameDitor et exportez votre premier jeu avec gn-runtime dans un exécutable autonome.',
		download: 'Télécharger pour Windows',
		github: 'Voir sur GitHub',
		note: 'Nécessite un GPU Vulkan 1.3 · Windows x64 · {size} · Code source sur GitHub',
	},
	footer: {
		tagline: 'Un moteur 3D léger pour créer et distribuer vos jeux en Rust et Vulkan.',
		version: 'v{v}',
		product: 'Produit',
		downloads: 'Téléchargements',
		docs: 'Documentation',
		roadmap: 'Feuille de route',
		resources: 'Ressources',
		architecture: 'Architecture',
		decisions: 'Décisions techniques',
		community: 'Communauté',
		releases: 'Versions',
		conventions: 'Conventions du projet',
		copyright: '© {year} Zenith Engine. Conçu avec Rust et Vulkan.',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};
