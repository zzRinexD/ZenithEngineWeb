import type { Translation } from '../translations';

export const de: Translation = {
	size: '12,5 MB',
	skipLink: 'Zum Inhalt springen',
	meta: {
		title: 'Zenith Engine — 3D-Motor in Rust und Vulkan',
		description:
			'Zenith Engine ist eine schlanke 3D-Spiel-Engine in Rust und Vulkan mit Echtzeit-Editor, isoliertem Lua-5.4-Scripting, Rapier-Physik und eigenständigem Windows-Export.',
		ogLocale: 'de_DE',
	},
	nav: {
		home: 'Zenith Engine — Startseite',
		mainLabel: 'Hauptnavigation',
		features: 'Funktionen',
		scripting: 'Scripting',
		gallery: 'Galerie',
		docs: 'Dokumentation',
		download: 'Herunterladen',
		downloadAria: '{v} für Windows herunterladen',
		githubAria: 'Zenith Engine auf GitHub',
		language: 'Sprache',
		menuOpen: 'Navigationsmenü öffnen',
		menuLabel: 'Mobile Navigation',
		menuLanguage: 'Sprache wählen',
	},
	hero: {
		pillVersion: '{v} ist jetzt verfügbar',
		pillPlatform: 'Windows x64',
		titleBefore: 'Mach Spiele, ',
		titleGrad: 'keine Motor-Bastelei',
		titleAfter: '.',
		lead: 'Von der Idee zur ausführbaren Datei: Echtzeit-Editor, Lua-Scripting, Physik und Audio – alles in einer schnellen Rust-und-Vulkan-Engine.',
		download: '{v} herunterladen',
		docs: 'Dokumentation',
		metaAria: 'Anforderungen und Funktionen',
		meta: ['Windows x64 · {size}', 'Vulkan-1.3-Rendering', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Zenith-Engine-Editor',
		shotAlt:
			'Echter Screenshot des GameDitor-Editors: Szenenhierarchie, Viewport mit Schachbrettfläche, zwei Würfeln und dem Gizmo der gerichteten Lichtquelle, Komponenten-Panel und Explorer.',
		chipLeft: 'PCF-Schatten · 32 Taps',
		chipRight: 'Echtzeit-Viewport · 3D-Gizmos',
	},
	stats: {
		aria: 'Zenith Engine in Zahlen',
		items: [
			{ value: '15', label: 'spezialisierte Crates im Workspace' },
			{ value: '128', label: 'dokumentierte technische Entscheidungen' },
			{ value: '720+', label: 'automatisierte Tests in der Engine' },
			{ value: '0', label: 'unsafe außerhalb von gn-rhi' },
		],
	},
	features: {
		eyebrow: 'Funktionen',
		titleBefore: 'Alles Wesentliche der Engine, ',
		titleGrad: 'ohne Ballast',
		lead: 'Jedes Teil ist in sicherem Rust geschrieben und lebt in seinem eigenen Crate. Eine kompakte Engine, gemessen durch Tests und dokumentiert Entscheidung für Entscheidung.',
		items: [
			{
				title: 'Reines Vulkan-1.3-Rendering',
				text: 'Eigene RHI auf ash mit WGSL-Shadern, kompiliert mit naga. 32-Tap-PCF-Schatten, bis zu 8 gerichtete Lichter und inhaltsbasierte Ressourcen-Caches.',
			},
			{
				title: 'Visueller GameDitor-Editor',
				text: 'Hierarchie, Inspector mit Undo und Redo, Echtzeit-Viewport mit 3D-Gizmos, sofortiger Play-Modus und integrierter Lua-Code-Editor.',
			},
			{
				title: 'Isoliertes Lua-5.4-Scripting',
				text: 'Eine Lua-VM pro Skript mit Sandbox-Umgebung, expliziten isolation- und reach-Berechtigungen sowie Kollisions-, Trigger- und UI-Events.',
			},
			{
				title: '3D-Physik mit Rapier',
				text: 'Transformierbare Collider, dynamische Körper, Trigger und vollständige Kontakt-Events: on_collision, on_trigger und ihre Exit-Gegenstücke.',
			},
			{
				title: '2D- und direktionales 3D-Audio',
				text: 'Wiedergabe mit rodio, Audiokanäle, Loops, Pause und Fortsetzen, Lautstärke pro Kanal und positionierter Klang aus Lua.',
			},
			{
				title: 'Exportiere dein Spiel',
				text: 'Datei → Exportieren… packt Szene und Assets zusammen mit gn-runtime in eine eigenständige Windows-EXE, ohne Editor oder Abhängigkeiten.',
			},
		],
	},
	code: {
		eyebrow: 'Scripting',
		titleBefore: 'Spiel-Logik in Lua, ',
		titleGrad: 'ohne Zeremonie',
		lead: 'Jede Script-Komponente läuft in ihrer eigenen Lua-5.4-VM mit eigener Umgebung. Du entscheidest, was sie mit anderen teilt.',
		points: [
			{
				title: 'Explizite Berechtigungen zwischen Skripten',
				text: 'isolation(0..4) legt fest, was andere Skripte lesen, aufrufen oder schreiben dürfen; reach(0..2) legt fest, wen dein Skript erreichen kann.',
			},
			{
				title: 'Engine-Events',
				text: 'on_collision, on_trigger, on_message und Maus-Callbacks erreichen das Skript der Entität – auch wenn Play pausiert ist.',
			},
			{
				title: 'Sandbox-Umgebung',
				text: 'Kein io, os, package oder debug, ein Instruktionslimit pro Aufruf und Fehler, die nur die defekte Instanz deaktivieren.',
			},
			{
				title: 'Deklarative API',
				text: 'entity, physics, input, audio, world, time, log und game: Eigenschaften, die sich wie normale Tabellen lesen und schreiben lassen.',
			},
		],
		filename: 'spieler.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Beispiel-Lua-Skript',
		sample: {
			header: '-- spieler.lua',
			commentIsolation: '-- andere Skripte dürfen meine Daten lesen',
			commentReach: '-- ich respektiere ihre Isolation',
			triggerParam: 'anderes',
			doorVar: 'tuer',
			target: 'Tür',
			message: 'oeffnen',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: 'Galerie',
		titleBefore: 'Der Editor und der Renderer, ',
		titleGrad: 'unverfälscht',
		lead: 'GameDitor in Aktion und Aufnahmen, die der Renderer selbst in seinen Regressionstests erzeugt. Was du siehst, zeichnet genau so Zenith Engine.',
		items: {
			editor: {
				title: 'GameDitor, der Editor',
				caption:
					'Szenenhierarchie, Echtzeit-Viewport mit Gizmos, Komponenten-Panel, Datei-Explorer und Play-Leiste, alles in einem Fenster.',
				alt: 'Echter Screenshot von GameDitor: Hierarchie mit Welt, Ebene, Würfel 1, Würfel 2, Gerichtetes Licht und Kamera; Viewport mit Schachbrettfläche, zwei Würfeln und dem Licht-Gizmo sowie Komponenten- und Explorer-Panels.',
			},
			shadows: {
				title: 'Dynamische Schatten',
				caption:
					'32-Tap-PCF-Shadowmap auf einer Schachbrettfläche mit zwei Würfeln in unterschiedlichen Höhen.',
				alt: 'Schachbrettfläche mit zwei Würfeln und ihren auf das Raster geworfenen Schatten.',
			},
			'two-lights': {
				title: 'Mehrere Lichter',
				caption:
					'Haupt-Gerichtetes Licht und Gegenlicht mit eigenem Schatten, im selben Frame addiert.',
				alt: 'Schachbrettszene, beleuchtet von zwei gerichteten Lichtern mit unabhängigen Schatten.',
			},
			'scene-hierarchy': {
				title: 'Hierarchie und unendliches Raster',
				caption:
					'Eltern-, Kind- und Enkel-Szene auf dem prozeduralen Raster, das jeden Pixelstrahl schneidet.',
				alt: 'Würfelhierarchie auf einem Raster, das bis zum Horizont reicht.',
			},
			texture: {
				title: 'Texturen und Mipmaps',
				caption:
					'Texturiertes glTF-Modell mit sRGB-Sampling, Mipmaps und Textur-Cache im VRAM.',
				alt: 'Texturierter Würfel mit Schachbrettmuster und roten Markierungen in Perspektive.',
			},
		},
	},
	cta: {
		eyebrow: 'Starte heute',
		titleBefore: 'Probiere Zenith Engine ',
		titleGrad: '{v}',
		lead: 'Lade das Windows-x64-Paket herunter, öffne GameDitor und exportiere dein erstes Spiel mit gn-runtime als eigenständige EXE.',
		download: 'Für Windows herunterladen',
		github: 'Auf GitHub ansehen',
		note: 'Erfordert Vulkan-1.3-GPU · Windows x64 · {size} · Quellcode auf GitHub',
	},
	footer: {
		tagline: 'Eine schlanke 3D-Engine, um deine Spiele in Rust und Vulkan zu erstellen und zu veröffentlichen.',
		version: 'v{v}',
		product: 'Produkt',
		downloads: 'Downloads',
		docs: 'Dokumentation',
		roadmap: 'Roadmap',
		resources: 'Ressourcen',
		architecture: 'Architektur',
		decisions: 'Technische Entscheidungen',
		community: 'Community',
		releases: 'Releases',
		conventions: 'Projektkonventionen',
		copyright: '© {year} Zenith Engine. Gebaut mit Rust und Vulkan.',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};
