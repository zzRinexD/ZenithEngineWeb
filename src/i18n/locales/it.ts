import type { Translation } from '../translations';

export const it: Translation = {
	size: '12,5 MB',
	skipLink: 'Salta al contenuto',
	meta: {
		title: 'Zenith Engine — Motore 3D in Rust e Vulkan',
		description:
			'Zenith Engine è un motore di gioco 3D leggero in Rust e Vulkan con editor in tempo reale, scripting Lua 5.4 isolato, fisica Rapier ed esportazione in eseguibile autonomo per Windows.',
		ogLocale: 'it_IT',
	},
	nav: {
		home: 'Zenith Engine — Home',
		mainLabel: 'Principale',
		features: 'Funzionalità',
		scripting: 'Scripting',
		gallery: 'Galleria',
		docs: 'Documentazione',
		download: 'Scarica',
		downloadAria: 'Scarica {v} per Windows',
		githubAria: 'Zenith Engine su GitHub',
		language: 'Lingua',
		menuOpen: 'Apri menu di navigazione',
		menuLabel: 'Navigazione mobile',
		menuLanguage: 'Scegli lingua',
	},
	hero: {
		pillVersion: '{v} è disponibile',
		pillPlatform: 'Windows x64',
		titleBefore: 'Crea giochi, ',
		titleGrad: 'non impazzire con il motore',
		titleAfter: '.',
		lead: "Dall'idea all'eseguibile: editor in tempo reale, scripting Lua, fisica e audio, tutto in un motore veloce in Rust e Vulkan.",
		download: 'Scarica {v}',
		docs: 'Documentazione',
		metaAria: 'Requisiti e funzionalità',
		meta: ['Windows x64 · {size}', 'Rendering Vulkan 1.3', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Editor di Zenith Engine',
		shotAlt:
			"Screenshot reale dell'editor GameDitor: gerarchia della scena, Viewport con il piano a scacchiera, due cubi e il gizmo della luce direzionale, pannello Componenti ed Esploratore.",
		chipLeft: 'Ombre PCF · 32 tap',
		chipRight: 'Viewport in tempo reale · gizmo 3D',
	},
	stats: {
		aria: 'Zenith Engine in numeri',
		items: [
			{ value: '15', label: 'crate specializzati nel workspace' },
			{ value: '128', label: 'decisioni tecniche documentate' },
			{ value: '720+', label: 'test automatizzati nel motore' },
			{ value: '0', label: 'unsafe fuori da gn-rhi' },
		],
	},
	features: {
		eyebrow: 'Funzionalità',
		titleBefore: "Tutto l'essenziale del motore, ",
		titleGrad: 'senza fronzoli',
		lead: 'Ogni pezzo è scritto in Rust sicuro e vive nel proprio crate. Un motore compatto, misurato con i test e documentato decisione per decisione.',
		items: [
			{
				title: 'Rendering Vulkan 1.3 puro',
				text: 'RHI personalizzata su ash con shader WGSL compilati da naga. Ombre PCF a 32 tap, fino a 8 luci direzionali e cache delle risorse per contenuto.',
			},
			{
				title: 'Editor visuale GameDitor',
				text: 'Gerarchia, Inspector con annulla e ripristina, Viewport in tempo reale con gizmo 3D, modalità Play istantanea ed editor di codice Lua integrato.',
			},
			{
				title: 'Scripting Lua 5.4 isolato',
				text: 'Una VM Lua per script con ambiente isolato, permessi espliciti isolation e reach ed eventi di collisione, trigger e UI.',
			},
			{
				title: 'Fisica 3D con Rapier',
				text: 'Collider trasformabili, corpi dinamici, trigger ed eventi di contatto completi: on_collision, on_trigger e le relative uscite.',
			},
			{
				title: 'Audio 2D e direzionale 3D',
				text: 'Riproduzione con rodio, canali audio, loop, pausa e ripresa, volume per canale e suono posizionato da Lua.',
			},
			{
				title: 'Esporta il tuo gioco',
				text: 'File → Esporta… impacchetta scena e asset insieme a gn-runtime in un eseguibile autonomo per Windows, senza editor né dipendenze.',
			},
		],
	},
	code: {
		eyebrow: 'Scripting',
		titleBefore: 'Logica di gioco in Lua, ',
		titleGrad: 'senza cerimonie',
		lead: 'Ogni componente Script gira nella propria VM Lua 5.4 con il proprio ambiente. Decidi tu cosa condividere con gli altri.',
		points: [
			{
				title: 'Permessi espliciti tra script',
				text: 'isolation(0..4) decide cosa gli altri script possono leggere, invocare o scrivere; reach(0..2) decide chi può raggiungere il tuo.',
			},
			{
				title: 'Eventi del motore',
				text: "on_collision, on_trigger, on_message e i callback del mouse arrivano allo script proprietario dell'entità, anche con Play in pausa.",
			},
			{
				title: 'Ambiente isolato',
				text: "Niente io, os, package o debug, limite di istruzioni per chiamata ed errori che disattivano solo l'istanza rotta.",
			},
			{
				title: 'API dichiarativa',
				text: 'entity, physics, input, audio, world, time, log e game: proprietà che si leggono e scrivono come tabelle normali.',
			},
		],
		filename: 'giocatore.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Esempio di script Lua',
		sample: {
			header: '-- giocatore.lua',
			commentIsolation: '-- gli altri script leggono i miei dati',
			commentReach: '-- rispetto il loro isolamento',
			triggerParam: 'altro',
			doorVar: 'porta',
			target: 'Porta',
			message: 'apri',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: 'Galleria',
		titleBefore: "L'editor e il renderer, ",
		titleGrad: 'senza ritocchi',
		lead: 'GameDitor in azione e schermate generate dal renderer stesso durante i suoi test di regressione. Quello che vedi è esattamente ciò che disegna Zenith Engine.',
		items: {
			editor: {
				title: "GameDitor, l'editor",
				caption:
					'Gerarchia della scena, Viewport in tempo reale con gizmo, pannello Componenti, Esploratore di file e barra di Play, tutto in una finestra.',
				alt: 'Screenshot reale di GameDitor: gerarchia con Mondo, Piano, Cubo 1, Cubo 2, Luce direzionale e Camera; Viewport con il piano a scacchiera, due cubi e il gizmo della luce, più i pannelli Componenti ed Esploratore.',
			},
			shadows: {
				title: 'Ombre dinamiche',
				caption:
					'Shadow map PCF a 32 tap su un piano a scacchiera con due cubi ad altezze diverse.',
				alt: 'Piano a scacchiera con due cubi e le loro ombre proiettate sulla griglia.',
			},
			'two-lights': {
				title: 'Luci multiple',
				caption:
					'Luce direzionale principale e controluce con la propria ombra, sommate nello stesso frame.',
				alt: 'Scena a scacchiera illuminata da due luci direzionali con ombre indipendenti.',
			},
			'scene-hierarchy': {
				title: 'Gerarchia e griglia infinita',
				caption:
					'Scena padre, figlio e nipote sulla griglia procedurale che taglia il raggio di ogni pixel.',
				alt: "Cubi in gerarchia su una griglia che si estende fino all'orizzonte.",
			},
			texture: {
				title: 'Texture e mipmap',
				caption:
					'Modello glTF texturizzato con campionamento sRGB, mipmap e cache delle texture in VRAM.',
				alt: 'Cubo texturizzato con un motivo a scacchiera e segni rossi, visto in prospettiva.',
			},
		},
	},
	cta: {
		eyebrow: 'Inizia oggi',
		titleBefore: 'Prova Zenith Engine ',
		titleGrad: '{v}',
		lead: 'Scarica il pacchetto per Windows x64, apri GameDitor ed esporta il tuo primo gioco con gn-runtime in un eseguibile autonomo.',
		download: 'Scarica per Windows',
		github: 'Vedi su GitHub',
		note: 'Richiede GPU con Vulkan 1.3 · Windows x64 · {size} · Codice sorgente su GitHub',
	},
	footer: {
		tagline: 'Un motore 3D leggero per creare ed esportare i tuoi giochi in Rust e Vulkan.',
		version: 'v{v}',
		product: 'Prodotto',
		downloads: 'Download',
		docs: 'Documentazione',
		roadmap: 'Roadmap',
		resources: 'Risorse',
		architecture: 'Architettura',
		decisions: 'Decisioni tecniche',
		community: 'Comunità',
		releases: 'Release',
		conventions: 'Convenzioni del progetto',
		copyright: '© {year} Zenith Engine. Realizzato con Rust e Vulkan.',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};
