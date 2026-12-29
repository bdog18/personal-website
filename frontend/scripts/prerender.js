/**
 * Post-build step (see package.json "build" script): boots the freshly
 * built dist/ locally, visits every route in a headless browser, and writes
 * the fully-rendered HTML to <route>/index.html. This is what lets curl,
 * search crawlers, and link unfurlers - none of which run JavaScript - see
 * real content instead of the empty SPA shell.
 *
 * Static routes are hardcoded below. The one dynamic route, /writing/:id,
 * is discovered at runtime from the rendered /writing page's own links
 * rather than re-importing src/data/writings.js here (that file uses ESM
 * `export` syntax Node can't require() as-is, and re-deriving the list this
 * way means a newly published writeup is picked up automatically).
 *
 * Also writes dist/sitemap.xml from the same route list.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const puppeteer = require('puppeteer');

const DIST_DIR = path.join(__dirname, '..', 'dist');
const SITE_URL = 'https://brendenrunion.com';
// Add new pages here: the Caddyfile answers 404 for any route without a file.
const STATIC_ROUTES = ['/', '/about', '/projects', '/resume', '/writing'];
// Matches no route, so it renders the not-found view. Served for bad addresses.
const NOT_FOUND_ROUTE = '/404';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.pdf': 'application/pdf',
  '.webmanifest': 'application/manifest+json',
};

// Minimal static file server with SPA fallback to index.html, so routes render
// before their own files exist. Production uses the Caddyfile instead.
function startServer(rootDir) {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    const filePath = path.join(rootDir, urlPath);

    fs.stat(filePath, (err, stats) => {
      const resolved = !err && stats.isFile() ? filePath : path.join(rootDir, 'index.html');
      const ext = path.extname(resolved);
      res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
      fs.createReadStream(resolved).pipe(res);
    });
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

function outputPathFor(route) {
  if (route === '/') return path.join(DIST_DIR, 'index.html');
  if (route === NOT_FOUND_ROUTE) return path.join(DIST_DIR, '404.html');
  return path.join(DIST_DIR, route.slice(1), 'index.html');
}

async function renderRoute(page, baseUrl, route) {
  await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle0' });
  await page.waitForFunction(
    () => {
      const title = document.querySelector('.page-title');
      return title && title.textContent.trim().length > 0;
    },
    { timeout: 10000 }
  );
  return page.content();
}

async function discoverWritingRoutes(page, baseUrl) {
  await page.goto(`${baseUrl}/writing`, { waitUntil: 'networkidle0' });
  await page.waitForFunction(
    () => document.querySelectorAll('a[href^="/writing/"]').length > 0,
    { timeout: 10000 }
  );
  const hrefs = await page.$$eval('a[href^="/writing/"]', (els) =>
    els.map((el) => el.getAttribute('href'))
  );
  return [...new Set(hrefs)];
}

function buildSitemap(routes) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = routes
    .map(
      (route) =>
        `  <url>\n    <loc>${SITE_URL}${route === '/' ? '/' : route}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function main() {
  const server = await startServer(DIST_DIR);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  let browser;
  try {
    browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
  } catch (err) {
    console.error(
      '\nPrerendering could not launch Chromium. This almost always means the ' +
        'build environment is missing a shared library Chromium needs (e.g. ' +
        'libnss3, libgtk-3-0, libglib-2.0) - see the full list in ' +
        'railpack.json\'s buildAptPackages. This is expected to fail loudly, ' +
        'not fall back to an un-prerendered dist/.\n'
    );
    throw err;
  }

  try {
    const page = await browser.newPage();

    const writingRoutes = await discoverWritingRoutes(page, baseUrl);
    const routes = [...STATIC_ROUTES, ...writingRoutes];
    console.log(`Prerendering ${routes.length} routes: ${routes.join(', ')}`);

    for (const route of [...routes, NOT_FOUND_ROUTE]) {
      const html = await renderRoute(page, baseUrl, route);
      const outPath = outputPathFor(route);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, html);
      console.log(`  wrote ${path.relative(DIST_DIR, outPath)}`);
    }

    const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
    fs.writeFileSync(sitemapPath, buildSitemap(routes));
    console.log(`  wrote ${path.relative(DIST_DIR, sitemapPath)}`);
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error('Prerendering failed:', err);
  process.exit(1);
});
