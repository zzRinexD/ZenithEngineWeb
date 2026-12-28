import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const DOCS_SRC = path.join(ROOT, 'src/content/docs');
const DOCS_EN = path.join(DOCS_SRC, 'docs');
const OUT_DIR = path.join(ROOT, 'public');

// Same 12 locales configured in Starlight (astro.config.mjs).
// English keeps `docs-complete.md` and Spanish `docs-complete-es.md` for
// backward compatibility; the remaining locales use `docs-complete-<locale>.md`.
const LOCALES = [
  { code: 'en', out: 'docs-complete.md' },
  { code: 'es', out: 'docs-complete-es.md' },
  ...['pt', 'fr', 'it', 'de', 'ru', 'pl', 'ja', 'zh-hans', 'zh-hant', 'ko'].map((code) => ({
    code,
    out: `docs-complete-${code}.md`,
  })),
];

// Chapter order matching the sidebar (excluding index).
const ORDER = [
  'what-is-zenith-engine',
  'installation',
  'visual-editor',
  'scenes-entities-hierarchy',
  'models-primitives-textures',
  'physics-collisions',
  'audio-2d-3d',
  'lua-scripting',
  'security-communication-scripts',
  'ui-interfaces',
  'lua-reference',
  'lua-variable-reference',
  'exportation-distribution',
];

function stripFrontmatter(src) {
  return src.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim();
}

function readChapter(dir, slug) {
  const file = path.join(dir, slug + '.mdx');
  if (!fs.existsSync(file)) return '';
  return stripFrontmatter(fs.readFileSync(file, 'utf8'));
}

/**
 * Build the unified docs for a locale. Chapters not translated yet fall back
 * to the English source, matching Starlight's fallback content behavior.
 */
function build(localeDir, fallbackDir = DOCS_EN) {
  return ORDER
    .map((slug) => readChapter(localeDir, slug) || readChapter(fallbackDir, slug))
    .filter(Boolean)
    .join('\n\n\n\n\n\n\n\n\n\n');
}

for (const { code, out } of LOCALES) {
  const localeDir = code === 'en' ? DOCS_EN : path.join(DOCS_SRC, code, 'docs');
  const content = build(localeDir);
  fs.writeFileSync(path.join(OUT_DIR, out), content, 'utf8');
  console.log('wrote', out);
}
