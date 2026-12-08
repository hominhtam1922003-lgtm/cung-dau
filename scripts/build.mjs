import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MODULES_DIR = path.join(ROOT, 'src', 'modules');
const MANIFEST_PATH = path.join(ROOT, 'src', 'manifest.json');
const OUT_PATH = path.join(ROOT, 'public', 'game', 'client-camtu.mjs');

const { manifest, tail } = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const parts = [];
for (const entry of manifest) {
  const body = fs.readFileSync(path.join(MODULES_DIR, entry.file), 'utf8');
  parts.push(entry.prefix);
  parts.push(`//#region ${entry.region}\n`);
  parts.push(body);
  parts.push('//#endregion');
}
parts.push(tail);

const out = parts.join('');
fs.writeFileSync(OUT_PATH, out, 'utf8');
console.log(`Built public/game/client-camtu.mjs (${out.length} bytes from ${manifest.length} modules)`);
