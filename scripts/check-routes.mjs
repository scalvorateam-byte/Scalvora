import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { pages } from '../content/site-content.mjs';

const root = resolve(process.argv[2] || 'dist');
const legacy = ['index.html', 'about.html', 'services/seller-account-setup.html', 'services/amazon-product-listing.html', 'services/flipkart-product-listing.html', 'services/amazon-account-management.html', 'services/flipkart-account-management.html', 'services/meta-ads-management.html', 'services/social-media-management.html', 'services/web-development.html'];
const generated = [...pages.filter(page => page.status === 'published').map(page => `${page.path.slice(1)}index.html`), 'about/index.html'];
const missing = [...legacy, ...generated].filter(path => !existsSync(join(root, path)));
const htmlFiles = [];
const walk = directory => {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.name.endsWith('.html')) htmlFiles.push(path);
  }
};
walk(root);
const broken = [];
for (const page of htmlFiles) {
  const html = readFileSync(page, 'utf8');
  for (const match of html.matchAll(/\b(?:href|src|poster)=["']([^"']+)["']/g)) {
    const ref = match[1];
    if (!ref || /^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(ref)) continue;
    const pathname = decodeURIComponent(ref.split(/[?#]/)[0]);
    if (!pathname) continue;
    const target = pathname.startsWith('/') ? join(root, pathname) : resolve(dirname(page), pathname);
    const candidate = extname(target) ? target : join(target, 'index.html');
    if (!candidate.startsWith(root) || !existsSync(candidate) || statSync(candidate).isDirectory()) broken.push(`${page.slice(root.length + 1)} → ${ref}`);
  }
}
if (missing.length || broken.length) {
  for (const item of missing) console.error(`Missing route: ${item}`);
  for (const item of broken) console.error(`Broken local reference: ${item}`);
  process.exitCode = 1;
} else console.log(`Verified ${legacy.length} legacy routes, ${generated.length} generated routes and local references in ${htmlFiles.length} HTML pages.`);
