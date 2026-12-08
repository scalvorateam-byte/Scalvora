import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../content/site-content.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const allowedTypes = new Set(['hub', 'service', 'article', 'tool', 'resource', 'industryGuide', 'contact', 'portfolio']);
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const published = pages.filter(item => item.status === 'published');
const byId = new Map(pages.map(item => [item.id, item]));
const byPath = new Map(pages.map(item => [item.path, item]));
const required = ['id', 'path', 'slug', 'title', 'seoTitle', 'metaDescription', 'mainKeyword', 'secondaryKeywords', 'searchIntent', 'category', 'subcategory', 'author', 'status'];
const knownLegacy = new Set(['/', '/index.html', '/about.html', '/services/seller-account-setup.html', '/services/amazon-product-listing.html', '/services/flipkart-product-listing.html', '/services/amazon-account-management.html', '/services/flipkart-account-management.html', '/services/meta-ads-management.html', '/services/social-media-management.html', '/services/web-development.html']);

function validate() {
  const ids = new Set(); const paths = new Set(); const titles = new Set();
  for (const item of pages) {
    for (const field of required) if (item[field] === undefined || item[field] === null || item[field] === '') throw Error(`${item.id || '(unknown)'}: missing ${field}`);
    if (!allowedTypes.has(item.type)) throw Error(`${item.id}: invalid type`);
    if (!/^\/[a-z0-9/-]+\/$/.test(item.path) || item.slug !== item.path.split('/').filter(Boolean).at(-1)) throw Error(`${item.id}: invalid path/slug`);
    if (ids.has(item.id) || paths.has(item.path) || titles.has(item.seoTitle)) throw Error(`${item.id}: duplicate id, path or SEO title`);
    ids.add(item.id); paths.add(item.path); titles.add(item.seoTitle);
    if (!['informational', 'commercial', 'navigational', 'transactional'].includes(item.searchIntent)) throw Error(`${item.id}: invalid search intent`);
    if (!['draft', 'published'].includes(item.status)) throw Error(`${item.id}: invalid status`);
    if (!Array.isArray(item.secondaryKeywords) || !Array.isArray(item.blocks) || !Array.isArray(item.relatedIds) || !Array.isArray(item.internalLinks) || !Array.isArray(item.faq) || !Array.isArray(item.sources)) throw Error(`${item.id}: invalid collection field`);
    if (!item.author?.name || !item.author?.role) throw Error(`${item.id}: incomplete author`);
    const isDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
    if (item.status === 'published' && (!isDate(item.publishedAt) || !isDate(item.updatedAt))) throw Error(`${item.id}: publication dates required`);
    if (item.publishedAt && !isDate(item.publishedAt) || item.updatedAt && !isDate(item.updatedAt)) throw Error(`${item.id}: invalid date`);
    if (item.publishedAt && item.updatedAt && item.updatedAt < item.publishedAt) throw Error(`${item.id}: updatedAt predates publishedAt`);
    if (item.featuredImage && (!item.featuredImage.src?.startsWith('/') || !item.featuredImage.alt || !item.featuredImage.width || !item.featuredImage.height || !existsSync(join(root, item.featuredImage.src.slice(1))))) throw Error(`${item.id}: incomplete or missing image`);
    for (const reference of [...(item.children || []), ...(item.relatedIds || [])]) if (!byId.has(reference) || byId.get(reference).status !== 'published') throw Error(`${item.id}: invalid reference ${reference}`);
    for (const link of item.internalLinks || []) if (!byPath.has(link.path) && !knownLegacy.has(link.path)) throw Error(`${item.id}: invalid internal link ${link.path}`);
    for (const source of item.sources || []) if (!source.label || !/^https:\/\//.test(source.url) || !isDate(source.checkedAt)) throw Error(`${item.id}: invalid source`);
    const headings = new Set();
    for (const block of item.blocks || []) {
      if (!['paragraph', 'heading', 'list', 'callout'].includes(block.type)) throw Error(`${item.id}: invalid block`);
      if (block.type === 'heading') {
        if (headings.has(block.id) || !/^[a-z0-9-]+$/.test(block.id) || ![2, 3].includes(block.level || 2)) throw Error(`${item.id}: duplicate/invalid heading`);
        headings.add(block.id);
      }
    }
  }
}

const depth = path => path.split('/').filter(Boolean).length;
const prefix = item => '../'.repeat(depth(item.path));
const href = (item, path) => prefix(item) + path.replace(/^\//, '');
const card = (item, target, label = 'Explore') => `<a class="cp-card" href="${href(item, target.path)}"><span class="cp-card-type">${escape(target.category)} · ${escape(target.subcategory)}</span><h3>${escape(target.title)}</h3><p>${escape(target.metaDescription)}</p><span class="cp-card-link">${escape(label)} <span aria-hidden="true">↗</span></span></a>`;
const cardGrid = (item, targets, label) => `<div class="cp-card-grid">${targets.map(target => card(item, target, label)).join('')}</div>`;
const breadcrumbs = item => {
  const trail = [{ title: 'Home', path: '/' }];
  if (item.type === 'article') trail.push({ title: 'Blog', path: '/blog/' });
  if (item.type === 'industryGuide') trail.push({ title: 'Industry Guides', path: '/industry-guides/' });
  if (item.type === 'tool') trail.push({ title: 'Free Tools', path: '/free-tools/' });
  if (item.type === 'resource') trail.push({ title: 'Resources', path: '/resources/' });
  if (item.type === 'service') trail.push({ title: 'Services', path: '/services/' });
  return `<nav class="cp-breadcrumb" aria-label="Breadcrumb">${trail.map(part => `<a href="${href(item, part.path)}">${escape(part.title)}</a><span aria-hidden="true">/</span>`).join('')}<span aria-current="page">${escape(item.title)}</span></nav>`;
};
const renderBlock = block => {
  if (block.type === 'paragraph') return `<p>${escape(block.text)}</p>`;
  if (block.type === 'heading') return `<h${block.level || 2} id="${escape(block.id)}">${escape(block.text)}</h${block.level || 2}>`;
  if (block.type === 'list') return `<ul>${block.items.map(text => `<li>${escape(text)}</li>`).join('')}</ul>`;
  if (block.type === 'callout') return `<aside class="cp-callout"><strong>${escape(block.title)}</strong><p>${escape(block.text)}</p></aside>`;
  return '';
};
const toc = item => (item.blocks || []).filter(block => block.type === 'heading').map(block => ({ id: block.id, text: block.text }));
const readingTime = item => Math.max(1, Math.ceil([item.intro, ...(item.blocks || []).flatMap(block => [block.text, ...(block.items || [])])].filter(Boolean).join(' ').split(/\s+/).length / 220));

function body(item) {
  if (item.id === 'blog') {
    const section = (id, eyebrow, title, description, ids) => `<section class="cp-section cp-blog-section" id="${id}"><div class="cp-section-head"><div><span class="cp-eyebrow">${eyebrow}</span><h2>${title}</h2></div><p>${description}</p></div>${cardGrid(item, ids.map(childId => byId.get(childId)))}</section>`;
    return `<nav class="cp-topic-nav" aria-label="Explore the learning centre"><a href="#latest-articles">Latest articles</a><a href="#platform-guides">Platform guides</a><a href="#free-planning">Free tools &amp; resources</a><a href="#industry-topics">Industry guides</a></nav>`
      + section('latest-articles', 'Read & understand', 'Marketplace articles.', 'Practical reading for a clearer Amazon and Flipkart launch.', ['amazon-listing-guide', 'channel-guide', 'flipkart-checklist', 'amazon-checklist'])
      + section('platform-guides', 'Learn by platform', 'Choose where to start.', 'Follow a learning path for your selling channel, or explore the fundamentals that apply across marketplaces.', ['amazon-learning', 'flipkart-learning', 'ecommerce-guides'])
      + section('free-planning', 'Put ideas to work', 'Tools & resources.', 'Estimate per-order contribution and download a checklist you can adapt to your own launch.', ['margin-tool', 'launch-resource'])
      + section('industry-topics', 'Go deeper', 'Industry guides.', 'See how category-specific product facts and requirements shape a marketplace launch.', ['beauty-guide']);
  }
  if (item.type === 'hub') {
    const children = (item.children || []).map(id => byId.get(id));
    const [featured, ...rest] = children;
    const featuredMarkup = featured ? `<a class="cp-featured" href="${href(item, featured.path)}"><div class="cp-featured-copy"><span class="cp-eyebrow">Featured · ${escape(featured.category)}</span><h3>${escape(featured.title)}</h3><p>${escape(featured.metaDescription)}</p><span>Explore this ${featured.type === 'tool' ? 'tool' : featured.type === 'service' ? 'service' : 'guide'} ↗</span></div><div class="cp-featured-art" aria-hidden="true"><div class="cp-art-orbit"></div><div class="cp-art-panel"><i>SCALVORA / LEARNING</i><strong>${escape(featured.category)}</strong><span>01 · Learn</span><span>02 · Plan</span><span>03 · Grow</span></div><div class="cp-art-spark">✳</div></div></a>` : '';
    return `<section class="cp-section"><div class="cp-section-head"><div><span class="cp-eyebrow">Start exploring</span><h2>Find your next step.</h2></div><p>Choose a topic or service, then follow related guides as your plans become clearer.</p></div>${featuredMarkup}${rest.length ? cardGrid(item, rest) : ''}</section>`;
  }
  if (item.type === 'contact') return `<section class="cp-section cp-contact-options"><div><span class="cp-eyebrow">A direct conversation</span><h2>Tell us where you are now.</h2><p>Share your product category, current selling channels, biggest bottleneck and what you want to achieve next.</p><a class="cp-button" href="https://wa.me/919209248049?text=${encodeURIComponent('Hi Scalvora, I would like to discuss my Amazon or Flipkart marketplace plans.')}" target="_blank" rel="noopener noreferrer">Start on WhatsApp ↗</a></div><div class="cp-contact-note"><strong>A useful first message</strong><p>“We sell [products]. We are [new to marketplaces / already selling]. We need help with [setup / listings / operations].”</p><p>WhatsApp: +91 92092 48049</p></div></section>`;
  if (item.type === 'portfolio') return `<section class="cp-section"><div class="cp-section-head"><div><span class="cp-eyebrow">Selected work</span><h2>See the work in motion.</h2></div><p>The portfolio on our homepage includes marketplace work, brand stores and website walkthroughs from Arvian Business Solutions.</p></div><div class="cp-card-grid">${[['Marketplace projects', 'scalvora-strategy-reel-poster.jpg'], ['Brand store walkthroughs', 'kalprishi-brand-store-poster.jpg'], ['Website projects', 'craftvix-web-poster.jpg']].map(([title, image]) => `<a class="cp-card cp-project-card" href="${href(item, '/')}#portfolio"><img src="${href(item, `/portfolio-videos/${image}`)}" alt="${escape(title)} preview from the parent-company portfolio" loading="lazy"><h3>${escape(title)}</h3><span class="cp-card-link">Explore on the homepage ↗</span></a>`).join('')}</div><p class="cp-small">Project visuals and walkthroughs are attributed to Arvian Business Solutions. This page does not claim them as separate SCALVORA client engagements.</p><div class="cp-concept"><div><span class="cp-eyebrow">Illustrative concept · Not a client result</span><h3>Marketplace launch readiness board</h3><p>A sample of how we would bring account requirements, product data and operating tasks into one clear launch view. It demonstrates our planning approach and does not represent a completed client project.</p></div><ol><li><strong>01 / Prepare</strong><span>Business details, category checks and product facts</span></li><li><strong>02 / Launch</strong><span>Seller verification, first listings and open requests</span></li><li><strong>03 / Operate</strong><span>Stock, orders, account health and next priorities</span></li></ol></div></section>`;
  const contents = toc(item);
  const image = item.featuredImage ? `<figure class="cp-article-image"><img src="${href(item, item.featuredImage.src)}" alt="${escape(item.featuredImage.alt)}" width="${item.featuredImage.width}" height="${item.featuredImage.height}" loading="lazy"></figure>` : '';
  const dateLabel = item.updatedAt > item.publishedAt ? 'Updated' : 'Published';
  const content = `<div class="cp-article-layout"><article class="cp-article"><div class="cp-article-meta"><span>${escape(item.category)} / ${escape(item.subcategory)}</span><span>${escape(item.author.name)} · ${readingTime(item)} min read</span><time datetime="${item.updatedAt}">${dateLabel} ${escape(item.updatedAt)}</time></div>${image}${(item.blocks || []).map(renderBlock).join('')}${item.type === 'tool' ? toolMarkup(item) : ''}${item.type === 'resource' ? resourceMarkup(item) : ''}${item.faq.length ? `<section class="cp-faq" aria-labelledby="faq-title"><h2 id="faq-title">Frequently asked questions</h2>${item.faq.map(entry => `<details><summary>${escape(entry.question)}</summary><p>${escape(entry.answer)}</p></details>`).join('')}</section>` : ''}${item.sources.length ? `<section class="cp-sources"><h2>Sources and checks</h2><ul>${item.sources.map(source => `<li><a href="${escape(source.url)}" rel="noopener noreferrer" target="_blank">${escape(source.label)}</a> <small>checked ${escape(source.checkedAt)}</small></li>`).join('')}</ul></section>` : ''}</article><aside class="cp-side">${contents.length ? `<div class="cp-side-box"><strong>On this page</strong>${contents.map(entry => `<a href="#${escape(entry.id)}">${escape(entry.text)}</a>`).join('')}</div>` : ''}<div class="cp-side-box cp-side-promo"><span class="cp-eyebrow">Need a hand?</span><strong>Bring your next step into focus.</strong><p>Tell us about your products and where you want to sell.</p><a href="${href(item, '/contact/')}">Talk to SCALVORA ↗</a></div></aside></div>`;
  const links = (item.internalLinks || []).map(link => `<a href="${href(item, link.path)}">${escape(link.label)} ↗</a>`).join('');
  const related = (item.relatedIds || []).map(id => byId.get(id));
  return `<section class="cp-section">${content}${links ? `<div class="cp-more-links"><strong>Continue exploring</strong>${links}</div>` : ''}</section>${related.length ? `<section class="cp-section cp-related"><div class="cp-section-head"><div><span class="cp-eyebrow">Keep learning</span><h2>Related next steps.</h2></div></div>${cardGrid(item, related)}</section>` : ''}`;
}

function toolMarkup() { return `<form class="cp-calculator" id="margin-calculator"><h2>Estimate your contribution</h2><p>Enter amounts per order in rupees. Use actual current platform fees for your category.</p><div class="cp-form-grid">${[['price', 'Selling price', 1000], ['cost', 'Product cost', 400], ['fee', 'Marketplace fee', 150], ['shipping', 'Shipping', 70], ['packaging', 'Packaging', 20], ['ads', 'Ads per order', 80], ['returns', 'Expected return cost per order', 30]].map(([id, label, value]) => `<label>${label}<span>₹ <input name="${id}" type="number" min="0" step="0.01" value="${value}" inputmode="decimal" required></span></label>`).join('')}</div><div class="cp-result" aria-live="polite"><span>Estimated contribution per order</span><strong id="margin-result">₹250.00</strong><small id="margin-percent">25.0% of selling price</small></div><p class="cp-small">Estimate excludes taxes, payment adjustments and other costs you have not entered. It is not financial or tax advice.</p></form><script src="../../content-tool.js" defer></script>`; }
function resourceMarkup(item) { return `<div class="cp-download"><span class="cp-eyebrow">Editable spreadsheet file</span><h2>Get the launch checklist</h2><p>Open the CSV in Excel, Sheets or another spreadsheet app and adapt it to your business.</p><a class="cp-button" href="${href(item, '/downloads/marketplace-launch-checklist.csv')}" download>Download CSV ↘</a></div>`; }

function render(item) {
  const p = prefix(item);
  const nav = [['Services', '/services/'], ['Amazon', '/amazon-learning/'], ['Flipkart', '/flipkart-learning/'], ['Guides', '/ecommerce-guides/'], ['Blog', '/blog/'], ['Tools', '/free-tools/']];
  const navLinks = nav.map(([label, path]) => `<a href="${href(item, path)}"${item.path === path ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const description = escape(item.metaDescription);
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#fffaf7"><title>${escape(item.seoTitle)}</title><meta name="description" content="${description}"><meta property="og:type" content="${item.type === 'article' ? 'article' : 'website'}"><meta property="og:title" content="${escape(item.seoTitle)}"><meta property="og:description" content="${description}"><meta name="twitter:card" content="summary"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="${p}styles.css"><link rel="stylesheet" href="${p}content-platform.css"><link rel="stylesheet" href="${p}help-centre.css"><script src="${p}help-centre.js" defer></script></head>
<body class="cp-page"><div class="page"><div class="topline"><span><i class="live"></i> Marketplace growth, built around your brand</span><span>INDIA · SELL EVERYWHERE</span></div><header class="cp-header"><a class="brand" href="${p}index.html" aria-label="Scalvora home"><span class="brand-logo-window"><img class="brand-logo" src="${p}scalvora-logo.png" alt="Scalvora — Scale Beyond Limits" width="2172" height="724"></span></a><nav class="cp-desktop-nav" aria-label="Main navigation">${navLinks}<a class="nav-cta" href="${href(item, '/contact/')}">Contact</a></nav><details class="cp-mobile-nav"><summary>Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Mobile navigation">${navLinks}<a href="${href(item, '/contact/')}">Contact</a></nav></details></header><main>${breadcrumbs(item)}<section class="cp-hero"><span class="cp-eyebrow">${escape(item.category)} · ${escape(item.subcategory)}</span><h1>${escape(item.title)}</h1><p>${escape(item.intro || item.metaDescription)}</p>${item.type === 'hub' ? `<a class="cp-text-link" href="${href(item, '/contact/')}">Talk to our team ↗</a>` : ''}</section>${body(item)}<section class="cp-cta"><div><span class="cp-eyebrow">Scale Beyond Limits.</span><h2>Make the next step clear.</h2><p>Tell us what you sell and where you want your marketplace business to go.</p></div><a href="${href(item, '/contact/')}">Book a consultation ↗</a></section></main><footer class="cp-footer"><div><a href="${p}index.html"><strong>SCALVORA</strong></a><span>Scale Beyond Limits.</span></div><nav aria-label="Footer navigation"><a href="${href(item, '/about/')}">About</a><a href="${href(item, '/services/')}">Services</a><a href="${href(item, '/portfolio/')}">Portfolio</a><a href="${href(item, '/resources/')}">Resources</a><a href="${href(item, '/contact/')}">Contact</a></nav><small>© 2026 SCALVORA · India</small></footer></div></body></html>`;
}

validate();
for (const item of published) {
  const target = join(root, item.path.slice(1), 'index.html');
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, render(item));
}
const alias = join(root, 'about', 'index.html');
mkdirSync(dirname(alias), { recursive: true });
writeFileSync(alias, '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0; url=../about.html"><title>About SCALVORA</title></head><body><p>The About page is at <a href="../about.html">About SCALVORA</a>.</p></body></html>');
console.log(`Generated ${published.length + 1} content routes.`);
