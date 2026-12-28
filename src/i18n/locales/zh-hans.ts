import type { Translation } from '../translations';

export const zhHans: Translation = {
	size: '12.5 MB',
	skipLink: '跳转到内容',
	meta: {
		title: 'Zenith Engine — 基于 Rust 和 Vulkan 的 3D 游戏引擎',
		description:
			'Zenith Engine 是一款基于 Rust 和 Vulkan 的轻量级 3D 游戏引擎，具备实时编辑器、隔离的 Lua 5.4 脚本、Rapier 物理以及独立 Windows 可执行文件导出。',
		ogLocale: 'zh_CN',
	},
	nav: {
		home: 'Zenith Engine — 首页',
		mainLabel: '主导航',
		features: '功能',
		scripting: '脚本',
		gallery: '画廊',
		docs: '文档',
		download: '下载',
		downloadAria: '下载适用于 Windows 的 {v}',
		githubAria: 'GitHub 上的 Zenith Engine',
		language: '语言',
		menuOpen: '打开导航菜单',
		menuLabel: '移动端导航',
		menuLanguage: '选择语言',
	},
	hero: {
		pillVersion: '{v} 现已发布',
		pillPlatform: 'Windows x64',
		titleBefore: '做游戏，',
		titleGrad: '而不是和引擎较劲',
		titleAfter: '。',
		lead: '从想法到可执行文件：实时编辑器、Lua 脚本、物理与音频，全部集成在快速的 Rust + Vulkan 引擎中。',
		download: '下载 {v}',
		docs: '文档',
		metaAria: '要求与功能',
		meta: ['Windows x64 · {size}', 'Vulkan 1.3 渲染', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Zenith Engine 编辑器',
		shotAlt:
			'GameDitor 编辑器的真实截图：场景层级、显示棋盘格平面、两个立方体和方向光 gizmo 的 Viewport、组件面板与资源管理器。',
		chipLeft: 'PCF 阴影 · 32 次采样',
		chipRight: '实时 Viewport · 3D gizmo',
	},
	stats: {
		aria: 'Zenith Engine 数据',
		items: [
			{ value: '15', label: '个工作区专用 crate' },
			{ value: '128', label: '项已记录的技术决策' },
			{ value: '720+', label: '个引擎自动化测试' },
			{ value: '0', label: '个 gn-rhi 之外的 unsafe' },
		],
	},
	features: {
		eyebrow: '功能',
		titleBefore: '引擎该有的全都有，',
		titleGrad: '没有多余噱头',
		lead: '每个部件都用安全的 Rust 编写，并拥有自己的 crate。紧凑的引擎，由测试度量，逐项决策记录。',
		items: [
			{
				title: '纯 Vulkan 1.3 渲染',
				text: '基于 ash 的自有 RHI，WGSL 着色器由 naga 编译。32 次采样 PCF 阴影、最多 8 个方向光，以及按内容哈希的资源缓存。',
			},
			{
				title: '可视化编辑器 GameDitor',
				text: '层级面板、带撤销/重做的 Inspector、带 3D gizmo 的实时 Viewport、即时 Play 模式以及内置 Lua 代码编辑器。',
			},
			{
				title: '隔离的 Lua 5.4 脚本',
				text: '每个脚本拥有独立的 Lua 虚拟机沙盒环境、显式的 isolation 与 reach 权限，以及碰撞、触发器与 UI 事件。',
			},
			{
				title: '基于 Rapier 的 3D 物理',
				text: '可变换的碰撞体、动态刚体、触发器以及完整的接触事件：on_collision、on_trigger 及其退出事件。',
			},
			{
				title: '2D 与定向 3D 音频',
				text: '基于 rodio 的播放、音频通道、循环、暂停与恢复、按通道音量，以及来自 Lua 的定位音效。',
			},
			{
				title: '导出你的游戏',
				text: '文件 → 导出… 将场景与资源连同 gn-runtime 打包成独立的 Windows 可执行文件，无需编辑器或额外依赖。',
			},
		],
	},
	code: {
		eyebrow: '脚本',
		titleBefore: '用 Lua 编写游戏逻辑，',
		titleGrad: '简洁直接',
		lead: '每个 Script 组件都在各自的 Lua 5.4 虚拟机与环境中运行。由你决定它与其他脚本共享什么。',
		points: [
			{
				title: '脚本间的显式权限',
				text: 'isolation(0..4) 决定其他脚本能读取、调用或写入什么；reach(0..2) 决定你的脚本能触达谁。',
			},
			{
				title: '引擎事件',
				text: 'on_collision、on_trigger、on_message 和鼠标回调会送达实体所属脚本，即使 Play 已暂停也能触发。',
			},
			{
				title: '沙盒环境',
				text: '没有 io、os、package 或 debug，每次调用有指令上限，错误只会禁用出错的实例。',
			},
			{
				title: '声明式 API',
				text: 'entity、physics、input、audio、world、time、log 与 game：像普通表一样读写属性。',
			},
		],
		filename: 'player.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Lua 脚本示例',
		sample: {
			header: '-- player.lua',
			commentIsolation: '-- 其他脚本可以读取我的数据',
			commentReach: '-- 我尊重它们的隔离',
			triggerParam: 'other',
			doorVar: 'door',
			target: 'Door',
			message: 'open',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: '画廊',
		titleBefore: '编辑器与渲染器，',
		titleGrad: '未经修饰',
		lead: '运行中的 GameDitor，以及渲染器在其回归测试中生成的截图。你看到的就是 Zenith Engine 实际绘制的内容。',
		items: {
			editor: {
				title: 'GameDitor，编辑器',
				caption:
					'场景层级、带 gizmo 的实时 Viewport、组件面板、文件资源管理器与 Play 栏，全部在一个窗口中。',
				alt: 'GameDitor 的真实截图：包含世界、平面、立方体 1、立方体 2、方向光和相机的层级；显示棋盘格平面、两个立方体与光源 gizmo 的 Viewport，以及组件和资源管理器面板。',
			},
			shadows: {
				title: '动态阴影',
				caption:
					'棋盘格平面上两个不同高度立方体的 32 次采样 PCF 阴影贴图。',
				alt: '棋盘格平面上的两个立方体及其投射到网格上的阴影。',
			},
			'two-lights': {
				title: '多光源',
				caption:
					'主方向光与带独立阴影的逆光在同一帧中叠加。',
				alt: '由两个方向光照亮、分别带有独立阴影的棋盘格场景。',
			},
			'scene-hierarchy': {
				title: '层级与无限网格',
				caption:
					'父、子、孙场景立于切割每条像素射线的程序化网格之上。',
				alt: '沿网格延伸到地平线的层级立方体。',
			},
			texture: {
				title: '纹理与 mipmap',
				caption: '带 sRGB 采样、mipmap 和 VRAM 纹理缓存的贴图 glTF 模型。',
				alt: '透视视角下带棋盘格图案和红色标记的贴图立方体。',
			},
		},
	},
	cta: {
		eyebrow: '立即开始',
		titleBefore: '试用 Zenith Engine ',
		titleGrad: '{v}',
		lead: '下载 Windows x64 安装包，打开 GameDitor，用 gn-runtime 将你的第一个游戏导出为独立可执行文件。',
		download: '下载 Windows 版',
		github: '在 GitHub 查看',
		note: '需要支持 Vulkan 1.3 的 GPU · Windows x64 · {size} · 源代码位于 GitHub',
	},
	footer: {
		tagline: '轻量级 3D 引擎，用 Rust 和 Vulkan 创建并发布你的游戏。',
		version: 'v{v}',
		product: '产品',
		downloads: '下载',
		docs: '文档',
		roadmap: '路线图',
		resources: '资源',
		architecture: '架构',
		decisions: '技术决策',
		community: '社区',
		releases: '发布版本',
		conventions: '项目规范',
		copyright: '© {year} Zenith Engine。使用 Rust 与 Vulkan 构建。',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};
