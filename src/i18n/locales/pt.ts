import type { Translation } from '../translations';

export const pt: Translation = {
	size: '12,5 MB',
	skipLink: 'Pular para o conteúdo',
	meta: {
		title: 'Zenith Engine — Motor 3D em Rust e Vulkan',
		description:
			'Zenith Engine é um motor de jogos 3D leve em Rust e Vulkan com editor em tempo real, scripting Lua 5.4 isolado, física Rapier e exportação para executável independente no Windows.',
		ogLocale: 'pt_BR',
	},
	nav: {
		home: 'Zenith Engine — Início',
		mainLabel: 'Principal',
		features: 'Recursos',
		scripting: 'Scripting',
		gallery: 'Galeria',
		docs: 'Documentação',
		download: 'Baixar',
		downloadAria: 'Baixar {v} para Windows',
		githubAria: 'Zenith Engine no GitHub',
		language: 'Idioma',
		menuOpen: 'Abrir menu de navegação',
		menuLabel: 'Navegação móvel',
		menuLanguage: 'Escolher idioma',
	},
	hero: {
		pillVersion: '{v} já disponível',
		pillPlatform: 'Windows x64',
		titleBefore: 'Faça jogos, ',
		titleGrad: 'sem brigar com o motor',
		titleAfter: '.',
		lead: 'Da ideia ao executável: editor em tempo real, scripting Lua, física e áudio, tudo em um motor rápido em Rust e Vulkan.',
		download: 'Baixar {v}',
		docs: 'Documentação',
		metaAria: 'Requisitos e recursos',
		meta: ['Windows x64 · {size}', 'Renderização Vulkan 1.3', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Editor do Zenith Engine',
		shotAlt:
			'Captura real do editor GameDitor: hierarquia da cena, Viewport com o plano quadriculado, dois cubos e o gizmo da luz direcional, painel Componentes e Explorador.',
		chipLeft: 'Sombras PCF · 32 taps',
		chipRight: 'Viewport em tempo real · gizmos 3D',
	},
	stats: {
		aria: 'Zenith Engine em números',
		items: [
			{ value: '15', label: 'crates especializados no workspace' },
			{ value: '128', label: 'decisões técnicas documentadas' },
			{ value: '720+', label: 'testes automatizados no motor' },
			{ value: '0', label: 'unsafe fora do gn-rhi' },
		],
	},
	features: {
		eyebrow: 'Recursos',
		titleBefore: 'Tudo o que importa no motor, ',
		titleGrad: 'sem enrolação',
		lead: 'Cada peça é escrita em Rust seguro e vive em seu próprio crate. Um motor compacto, medido com testes e documentado decisão a decisão.',
		items: [
			{
				title: 'Renderização Vulkan 1.3 pura',
				text: 'RHI próprio sobre ash com shaders WGSL compilados por naga. Sombras PCF de 32 taps, até 8 luzes direcionais e cache de recursos por conteúdo.',
			},
			{
				title: 'Editor visual GameDitor',
				text: 'Hierarquia, Inspector com desfazer e refazer, Viewport em tempo real com gizmos 3D, Modo Play instantâneo e editor de código Lua integrado.',
			},
			{
				title: 'Scripting Lua 5.4 isolado',
				text: 'Uma VM Lua por script com ambiente isolado, permissões explícitas isolation e reach, e eventos de colisão, gatilhos e UI.',
			},
			{
				title: 'Física 3D com Rapier',
				text: 'Colliders transformáveis, corpos dinâmicos, gatilhos e eventos completos de contato: on_collision, on_trigger e suas saídas.',
			},
			{
				title: 'Áudio 2D e direcional 3D',
				text: 'Reprodução com rodio, canais de áudio, loops, pausa e continuação, volume por canal e som posicionado a partir de Lua.',
			},
			{
				title: 'Exporte seu jogo',
				text: 'Arquivo → Exportar… empacota cena e assets junto ao gn-runtime em um executável independente para Windows, sem editor nem dependências.',
			},
		],
	},
	code: {
		eyebrow: 'Scripting',
		titleBefore: 'Lógica de jogo em Lua, ',
		titleGrad: 'sem cerimônia',
		lead: 'Cada componente Script roda em sua própria VM Lua 5.4 com seu próprio ambiente. Você decide o que compartilha com os outros.',
		points: [
			{
				title: 'Permissões explícitas entre scripts',
				text: 'isolation(0..4) decide o que outros scripts podem ler, invocar ou escrever; reach(0..2) decide quem o seu pode alcançar.',
			},
			{
				title: 'Eventos do motor',
				text: 'on_collision, on_trigger, on_message e callbacks de mouse chegam ao script dono da entidade, também com o Play pausado.',
			},
			{
				title: 'Ambiente isolado',
				text: 'Sem io, os, package ou debug, com limite de instruções por chamada e erros que apenas desativam a instância quebrada.',
			},
			{
				title: 'API declarativa',
				text: 'entity, physics, input, audio, world, time, log e game: propriedades lidas e escritas como tabelas normais.',
			},
		],
		filename: 'jogador.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Exemplo de script em Lua',
		sample: {
			header: '-- jogador.lua',
			commentIsolation: '-- outros scripts leem meus dados',
			commentReach: '-- respeito o isolamento deles',
			triggerParam: 'outro',
			doorVar: 'porta',
			target: 'Porta',
			message: 'abrir',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: 'Galeria',
		titleBefore: 'O editor e o renderizador, ',
		titleGrad: 'sem retoques',
		lead: 'GameDitor em ação e capturas geradas pelo próprio renderizador em seus testes de regressão. O que você vê é exatamente o que o Zenith Engine desenha.',
		items: {
			editor: {
				title: 'GameDitor, o editor',
				caption:
					'Hierarquia da cena, Viewport em tempo real com gizmos, painel de Componentes, Explorador de arquivos e barra de Play, tudo em uma janela.',
				alt: 'Captura real do GameDitor: hierarquia com Mundo, Plano, Cubo 1, Cubo 2, Luz direcional e Câmera; Viewport com o plano quadriculado, dois cubos e o gizmo da luz, além dos painéis de Componentes e Explorador.',
			},
			shadows: {
				title: 'Sombras dinâmicas',
				caption:
					'Mapa de sombras PCF de 32 taps sobre um plano quadriculado com dois cubos em alturas diferentes.',
				alt: 'Plano quadriculado com dois cubos e suas sombras projetadas sobre a grade.',
			},
			'two-lights': {
				title: 'Múltiplas luzes',
				caption:
					'Luz direcional principal e contraluz com sua própria sombra, somadas no mesmo frame.',
				alt: 'Cena quadriculada iluminada por duas luzes direcionais com sombras independentes.',
			},
			'scene-hierarchy': {
				title: 'Hierarquia e grade infinita',
				caption:
					'Cena pai, filho e neto sobre a grade procedural que corta o raio de cada pixel.',
				alt: 'Cubos em hierarquia sobre uma grade que se estende até o horizonte.',
			},
			texture: {
				title: 'Texturas e mipmaps',
				caption:
					'Modelo glTF texturizado com amostragem sRGB, mipmaps e cache de texturas em VRAM.',
				alt: 'Cubo texturizado com padrão quadriculado e marcas vermelhas, visto em perspectiva.',
			},
		},
	},
	cta: {
		eyebrow: 'Comece hoje',
		titleBefore: 'Experimente o Zenith Engine ',
		titleGrad: '{v}',
		lead: 'Baixe o pacote para Windows x64, abra o GameDitor e exporte seu primeiro jogo com gn-runtime em um executável independente.',
		download: 'Baixar para Windows',
		github: 'Ver no GitHub',
		note: 'Requer GPU com Vulkan 1.3 · Windows x64 · {size} · Código-fonte no GitHub',
	},
	footer: {
		tagline: 'Um motor 3D leve para criar e exportar seus jogos em Rust e Vulkan.',
		version: 'v{v}',
		product: 'Produto',
		downloads: 'Downloads',
		docs: 'Documentação',
		roadmap: 'Roadmap',
		resources: 'Recursos',
		architecture: 'Arquitetura',
		decisions: 'Decisões técnicas',
		community: 'Comunidade',
		releases: 'Releases',
		conventions: 'Convenções do projeto',
		copyright: '© {year} Zenith Engine. Feito com Rust e Vulkan.',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};
