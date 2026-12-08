import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const output = join(root, 'dist');
const excluded = new Set(['.git', 'dist', 'scripts', 'content', 'node_modules']);
const allowedFiles = /\.(?:html|css|js|png|jpe?g|webp|svg|mp4|webm|ico|txt|xml|csv|pdf)$/i;

if (existsSync(output)) rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
for (const entry of readdirSync(root, { withFileTypes: true })) {
  if (excluded.has(entry.name) || entry.name.startsWith('.')) continue;
  const source = join(root, entry.name);
  const target = join(output, entry.name);
  if (entry.isDirectory()) cpSync(source, target, { recursive: true, filter: path => !path.includes('/.DS_Store') });
  else if (allowedFiles.test(entry.name)) cpSync(source, target);
}
console.log(`Built static site at ${output}`);
