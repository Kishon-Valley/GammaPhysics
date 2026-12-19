// Prerenders every reachable page to static HTML after `vite build`, so search
// engines and link previews see real content, titles and descriptions.
// Also writes sitemap.xml, robots.txt and app-shell.html (the fallback for
// unknown routes). Run via `npm run build`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');

const { render, getPageMeta, fullTitle, canonicalUrl, markdownPathFor, SITE_URL } = await import(
  pathToFileURL(serverEntry).href
);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('index.html template is missing <div id="root"></div>');
fs.writeFileSync(path.join(dist, 'app-shell.html'), template);

const SEEDS = [
  '/',
  '/concepts',
  '/ap-physics-1',
  '/ap-physics-2',
  '/ap-physics-pass',
  '/terms',
  '/privacy',
  '/changelog',
  '/teachers',
  '/definitions',
  '/simulations',
  '/free-fall',
  '/simulations/oscillations',
  '/simulations/newtonian-mechanics',
  '/simulations/conservation-laws',
  '/classical-mechanics',
  // Topic learning paths (LEARNING_PATH_IDS in src/data/topics.ts).
  '/topic/mechanics',
  '/topic/waves',
  '/topic/quantum',
  '/content/waves-and-oscillations',
  '/content/electromagnetism',
  '/content/quantum-physics',
  '/content/light',
  '/donate',
  '/contact',
];

/** Notes URLs → markdown file, mirroring the routes in App.tsx. */
function markdownFileFor(url) {
  // Contents page built from a markdown table of contents (QuantumPhysicsMarkdownContents).
  if (url === '/content/quantum-physics') return '/content/quantum-physics/index.md';
  const parts = url.split('/').filter(Boolean);
  if (parts[0] === 'light' && parts[1] === 'applications' && parts.length === 3) {
    return markdownPathFor('light', undefined, parts[2]);
  }
  const notesRoots = ['classical-mechanics', 'waves-and-oscillations', 'electromagnetism', 'quantum-physics', 'light', 'thermodynamics', 'modern-physics'];
  if (parts[0] === 'classical-mechanics' && parts.length === 2) return markdownPathFor(parts[0], parts[1]);
  if (parts[0] === 'topic' && parts.length === 2) return markdownPathFor('topic', parts[1]);
  if (notesRoots.includes(parts[0]) && parts.length === 3) {
    return markdownPathFor(parts[0], parts[1], parts[2]);
  }
  return null;
}

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LS = new RegExp(String.fromCharCode(0x2028), 'g');
const PS = new RegExp(String.fromCharCode(0x2029), 'g');
const safeJson = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(LS, '\\u2028').replace(PS, '\\u2029');

function headTags(url, meta) {
  const title = escapeHtml(fullTitle(meta.title));
  const desc = escapeHtml(meta.description);
  const canonical = canonicalUrl(url);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="GammaPhysics" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${SITE_URL}/images/GammaphysicsLogo.jpg" />`,
    `<meta name="twitter:card" content="summary" />`,
  ].join('\n    ');
}

function outputFile(url) {
  return url === '/' ? path.join(dist, 'index.html') : path.join(dist, ...url.split('/').filter(Boolean)) + '.html';
}

function internalLinks(html) {
  const found = new Set();
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = m[1].replace(/\/+$/, '') || '/';
    if (/\.[a-z0-9]+$/i.test(href)) continue; // files, not pages
    found.add(decodeURIComponent(href));
  }
  return found;
}

/** Every notes file → its URL (inverse of markdownFileFor), so pages whose
 *  contents lists load in the browser are still prerendered and in the sitemap. */
function notesUrlsFromFiles() {
  const contentDir = path.join(dist, 'content');
  const urls = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.md') && entry.name !== 'index.md') {
        const [topic, section, file] = path.relative(contentDir, full).split(path.sep);
        // Section overviews sit next to their folder, e.g. classical-mechanics/kinematics.md.
        if (!file && topic === 'classical-mechanics') {
          urls.push(`/classical-mechanics/${section.replace(/\.md$/, '')}`);
          continue;
        }
        if (!file) continue;
        const name = file.replace(/\.md$/, '');
        if (topic === 'light' && section === 'undefined') urls.push(`/light/applications/${name.replace(/^light-/, '')}`);
        else if (topic === 'light') urls.push(`/light/${section}/${name.replace(/^light-/, '')}`);
        else if (topic === 'waves-and-oscillations') urls.push(`/${topic}/${section}/${name.replace(/^waves-/, '')}`);
        else urls.push(`/${topic}/${section}/${name}`);
      }
    }
  };
  walk(contentDir);
  return urls.filter((u) => {
    const md = markdownFileFor(u);
    return md && fs.existsSync(path.join(dist, ...md.split('/').filter(Boolean)));
  });
}

/** Renders a page, retrying once on a timeout: the first render of a heavy page
 *  (the 3D sims) can pass the time limit while its code loads, and the retry is fast
 *  because the code is then cached. Without this, /free-fall could silently drop out. */
async function renderWithRetry(url, preload) {
  try {
    return await render(url, preload);
  } catch (err) {
    if (!/timed out/i.test(String(err?.message ?? err))) throw err;
    return render(url, preload);
  }
}

const queue = [...new Set([...SEEDS, ...notesUrlsFromFiles()])];
const seen = new Set(queue);
const written = [];
const skipped = [];

while (queue.length) {
  const url = queue.shift();
  let preload = {};
  const mdFile = markdownFileFor(url);
  if (mdFile) {
    const file = path.join(dist, ...mdFile.split('/').filter(Boolean));
    if (!fs.existsSync(file)) {
      skipped.push(`${url}  (missing ${mdFile})`);
      continue;
    }
    preload = { pathname: url, markdown: fs.readFileSync(file, 'utf8') };
  }

  let body;
  try {
    body = await renderWithRetry(url, preload);
  } catch (err) {
    skipped.push(`${url}  (render error: ${err?.message ?? err})`);
    continue;
  }

  const meta = getPageMeta(url, preload.markdown);
  // Function replacers: a string replacement would treat "$$", "$&", "$'" in the
  // page content (common in LaTeX maths) as special patterns and corrupt it.
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => headTags(url, meta))
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  if (preload.markdown) {
    html = html.replace('</head>', () => `  <script>window.__GP_PRELOAD__=${safeJson(preload)}</script>\n  </head>`);
  }

  const out = outputFile(url);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  written.push({ url, noindex: meta.noindex });

  for (const link of internalLinks(body)) {
    if (!seen.has(link)) {
      seen.add(link);
      queue.push(link);
    }
  }
}

const indexable = written.filter((p) => !p.noindex && canonicalUrl(p.url) === SITE_URL + (p.url === '/' ? '/' : p.url));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${escapeHtml(canonicalUrl(p.url))}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`Prerendered ${written.length} pages (${indexable.length} in sitemap).`);
if (skipped.length) {
  console.log(`Skipped ${skipped.length} linked URLs:`);
  for (const s of skipped) console.log('  ' + s);
}
fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true });
