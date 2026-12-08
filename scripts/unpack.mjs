import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BUNDLE_PATH = path.join(ROOT, 'public', 'game', 'client-2ce80f3f7715fbc7.mjs');
const MODULES_DIR = path.join(ROOT, 'src', 'modules');
const MANIFEST_PATH = path.join(ROOT, 'src', 'manifest.json');

const src = fs.readFileSync(BUNDLE_PATH, 'utf8');
const regionRe = /\/\/#region ([^\r\n]+)\r?\n([\s\S]*?)\/\/#endregion/g;

fs.mkdirSync(MODULES_DIR, { recursive: true });

const manifest = [];
let idx = 0;
let lastEnd = 0;
let m;

while ((m = regionRe.exec(src)) !== null) {
  const prefix = src.slice(lastEnd, m.index);
  const regionName = m[1].trim();
  const body = m[2];
  const safeName = regionName.replace(/[^A-Za-z0-9._-]+/g, '_').replace(/^_+/, '');
  const fileName = `${String(idx).padStart(3, '0')}_${safeName}`;
  fs.writeFileSync(path.join(MODULES_DIR, fileName), body, 'utf8');
  manifest.push({ index: idx, region: regionName, file: fileName, prefix });
  lastEnd = regionRe.lastIndex;
  idx++;
}

const tail = src.slice(lastEnd);
fs.writeFileSync(MANIFEST_PATH, JSON.stringify({ manifest, tail }, null, 2), 'utf8');
console.log(`Unpacked ${manifest.length} modules into src/modules/ (tail=${tail.length} bytes)`);
