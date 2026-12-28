import type { Translation } from '../translations';

export const zhHant: Translation = {
	size: '12.5 MB',
	skipLink: '跳至內容',
	meta: {
		title: 'Zenith Engine — 以 Rust 與 Vulkan 打造的 3D 遊戲引擎',
		description:
			'Zenith Engine 是一款以 Rust 與 Vulkan 打造的輕量級 3D 遊戲引擎，具備即時編輯器、隔離的 Lua 5.4 腳本、Rapier 物理以及獨立 Windows 可執行檔匯出功能。',
		ogLocale: 'zh_TW',
	},
	nav: {
		home: 'Zenith Engine — 首頁',
		mainLabel: '主導覽',
		features: '功能',
		scripting: '腳本',
		gallery: '圖庫',
		docs: '文件',
		download: '下載',
		downloadAria: '下載適用於 Windows 的 {v}',
		githubAria: 'GitHub 上的 Zenith Engine',
		language: '語言',
		menuOpen: '開啟導覽選單',
		menuLabel: '行動版導覽',
		menuLanguage: '選擇語言',
	},
	hero: {
		pillVersion: '{v} 現已推出',
		pillPlatform: 'Windows x64',
		titleBefore: '做遊戲，',
		titleGrad: '而不是和引擎搏鬥',
		titleAfter: '。',
		lead: '從想法到執行檔：即時編輯器、Lua 腳本、物理與音訊，全都整合在快速的 Rust + Vulkan 引擎中。',
		download: '下載 {v}',
		docs: '文件',
		metaAria: '需求與功能',
		meta: ['Windows x64 · {size}', 'Vulkan 1.3 渲染', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Zenith Engine 編輯器',
		shotAlt:
			'GameDitor 編輯器的實際截圖：場景階層、顯示棋盤格平面、兩個立方體與方向光 gizmo 的 Viewport、元件面板與檔案總管。',
		chipLeft: 'PCF 陰影 · 32 次取樣',
		chipRight: '即時 Viewport · 3D gizmo',
	},
	stats: {
		aria: 'Zenith Engine 數據',
		items: [
			{ value: '15', label: '個工作區專用 crate' },
			{ value: '128', label: '項已記錄的技術決策' },
			{ value: '720+', label: '個引擎自動化測試' },
			{ value: '0', label: '個 gn-rhi 之外的 unsafe' },
		],
	},
	features: {
		eyebrow: '功能',
		titleBefore: '引擎該有的全都有，',
		titleGrad: '沒有多餘裝飾',
		lead: '每個部件都以安全的 Rust 撰寫，並擁有自己的 crate。精巧的引擎，由測試衡量，逐項決策記錄。',
		items: [
			{
				title: '純 Vulkan 1.3 渲染',
				text: '基於 ash 的自有 RHI，WGSL 著色器由 naga 編譯。32 次取樣 PCF 陰影、最多 8 個方向光，以及依內容雜湊的資源快取。',
			},
			{
				title: '視覺化編輯器 GameDitor',
				text: '階層面板、含復原/重做的 Inspector、附 3D gizmo 的即時 Viewport、即時 Play 模式以及內建 Lua 程式碼編輯器。',
			},
			{
				title: '隔離的 Lua 5.4 腳本',
				text: '每個腳本擁有獨立的 Lua 虛擬機沙盒環境、明確的 isolation 與 reach 權限，以及碰撞、觸發器與 UI 事件。',
			},
			{
				title: '基於 Rapier 的 3D 物理',
				text: '可變換的碰撞體、動態剛體、觸發器以及完整的接觸事件：on_collision、on_trigger 與其結束事件。',
			},
			{
				title: '2D 與定向 3D 音訊',
				text: '基於 rodio 的播放、音訊通道、循環、暫停與繼續、各通道音量，以及來自 Lua 的定位音效。',
			},
			{
				title: '匯出你的遊戲',
				text: '檔案 → 匯出… 將場景與資源連同 gn-runtime 打包成獨立的 Windows 可執行檔，無需編輯器或額外相依。',
			},
		],
	},
	code: {
		eyebrow: '腳本',
		titleBefore: '以 Lua 撰寫遊戲邏輯，',
		titleGrad: '簡潔直接',
		lead: '每個 Script 元件都在各自的 Lua 5.4 虛擬機與環境中執行。由你決定它與其他腳本分享什麼。',
		points: [
			{
				title: '腳本間的明確權限',
				text: 'isolation(0..4) 決定其他腳本能讀取、呼叫或寫入什麼；reach(0..2) 決定你的腳本能觸及誰。',
			},
			{
				title: '引擎事件',
				text: 'on_collision、on_trigger、on_message 與滑鼠回呼會送達實體所屬腳本，即使 Play 已暫停也能觸發。',
			},
			{
				title: '沙盒環境',
				text: '沒有 io、os、package 或 debug，每次呼叫有指令上限，錯誤只會停用出錯的實例。',
			},
			{
				title: '宣告式 API',
				text: 'entity、physics、input、audio、world、time、log 與 game：像一般表格一樣讀寫屬性。',
			},
		],
		filename: 'player.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Lua 腳本範例',
		sample: {
			header: '-- player.lua',
			commentIsolation: '-- 其他腳本可以讀取我的資料',
			commentReach: '-- 我尊重它們的隔離',
			triggerParam: 'other',
			doorVar: 'door',
			target: 'Door',
			message: 'open',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: '圖庫',
		titleBefore: '編輯器與渲染器，',
		titleGrad: '未經修飾',
		lead: '執行中的 GameDitor，以及渲染器在其回歸測試中產生的截圖。你看到的就是 Zenith Engine 實際繪製的內容。',
		items: {
			editor: {
				title: 'GameDitor，編輯器',
				caption:
					'場景階層、附 gizmo 的即時 Viewport、元件面板、檔案總管與 Play 列，全部在同一個視窗中。',
				alt: 'GameDitor 的實際截圖：包含世界、平面、立方體 1、立方體 2、方向光與相機的階層；顯示棋盤格平面、兩個立方體與光源 gizmo 的 Viewport，以及元件和檔案總管面板。',
			},
			shadows: {
				title: '動態陰影',
				caption:
					'棋盤格平面上的 32 次取樣 PCF 陰影貼圖，兩個立方體位於不同高度。',
				alt: '棋盤格平面上的兩個立方體及其投射到網格上的陰影。',
			},
			'two-lights': {
				title: '多光源',
				caption:
					'主方向光與帶獨立陰影的逆光在同一影格中疊加。',
				alt: '由兩個方向光照亮、分別帶有獨立陰影的棋盤格場景。',
			},
			'scene-hierarchy': {
				title: '階層與無限網格',
				caption:
					'父、子、孫場景立於切割每條像素射線的程序化網格之上。',
				alt: '沿網格延伸至地平線的階層立方體。',
			},
			texture: {
				title: '紋理與 mipmap',
				caption: '附 sRGB 取樣、mipmap 與 VRAM 紋理快取的貼圖 glTF 模型。',
				alt: '透視視角下帶棋盤格圖案和紅色標記的貼圖立方體。',
			},
		},
	},
	cta: {
		eyebrow: '立即開始',
		titleBefore: '試用 Zenith Engine ',
		titleGrad: '{v}',
		lead: '下載 Windows x64 套件，開啟 GameDitor，用 gn-runtime 將你的第一個遊戲匯出為獨立可執行檔。',
		download: '下載 Windows 版',
		github: '在 GitHub 查看',
		note: '需要支援 Vulkan 1.3 的 GPU · Windows x64 · {size} · 原始碼位於 GitHub',
	},
	footer: {
		tagline: '輕量級 3D 引擎，以 Rust 與 Vulkan 建立並發布你的遊戲。',
		version: 'v{v}',
		product: '產品',
		downloads: '下載',
		docs: '文件',
		roadmap: '路線圖',
		resources: '資源',
		architecture: '架構',
		decisions: '技術決策',
		community: '社群',
		releases: '版本發布',
		conventions: '專案規範',
		copyright: '© {year} Zenith Engine。以 Rust 與 Vulkan 打造。',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};
