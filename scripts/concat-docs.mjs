import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const DOCS_EN = path.join(ROOT, 'src/content/docs/docs');
const DOCS_ES = path.join(ROOT, 'src/content/docs/es/docs');
const OUT_DIR = path.join(ROOT, 'public');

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

function build(dir) {
  return ORDER
    .map(slug => {
      const file = path.join(dir, slug + '.mdx');
      if (!fs.existsSync(file)) return '';
      return stripFrontmatter(fs.readFileSync(file, 'utf8'));
    })
    .filter(Boolean)
    .join('\n\n\n\n\n\n\n\n\n\n');
}

for (const [dir, out] of [[DOCS_EN, 'docs-complete.md'], [DOCS_ES, 'docs-complete-es.md']]) {
  const content = build(dir);
  fs.writeFileSync(path.join(OUT_DIR, out), content, 'utf8');
  console.log('wrote', out);
}
