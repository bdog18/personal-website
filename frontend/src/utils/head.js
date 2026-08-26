/**
 * Updates the document head's title, description, canonical, and social
 * preview tags in place, rather than creating new ones. `public/index.html`
 * already ships a full set of these tags (needed for the very first paint,
 * before any JS runs) - this just keeps them in sync with the current route,
 * client-side, and is also what the build-time prerenderer captures per
 * route (see scripts/prerender.js).
 */
const SITE_URL = 'https://brendenrunion.com';

function setMeta(selector, attr, content) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, content);
}

export function updateHead({ title, description, path }) {
  const url = `${SITE_URL}${path}`;

  document.title = title;

  setMeta('meta[name="description"]', 'content', description);
  setMeta('link[rel="canonical"]', 'href', url);

  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', url);

  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
}

export default updateHead;
