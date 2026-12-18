// Fills the built dist/index.html with the server-rendered page, so every word
// is in the HTML without running JavaScript. Run after `vite build` and
// `vite build --ssr src/entry-server.tsx --outDir dist-ssr` (see package.json).
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root = resolve(fileURLToPath(import.meta.url), '../..');
const htmlPath = resolve(root, 'dist/index.html');
const ssrDir = resolve(root, 'dist-ssr');

async function inlineCss(page) {
  const re = /<link rel="stylesheet"(?: crossorigin)? href="(\/assets\/[^"]+\.css)">/g;
  let out = page;
  for (const [tag, href] of page.matchAll(re)) {
    const css = await readFile(resolve(root, 'dist', '.' + href), 'utf8');
    out = out.replace(tag, () => `<style>${css}</style>`);
  }
  return out;
}

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
const { head, html } = await render();

const template = await readFile(htmlPath, 'utf8');
if (!template.includes('<!--app-html-->') || !template.includes('<!--app-head-->')) {
  throw new Error('dist/index.html is missing the <!--app-head--> / <!--app-html--> placeholders');
}
// Inline the home page's small stylesheet so it doesn't block the first render.
const inlined = await inlineCss(template);
await writeFile(htmlPath, inlined.replace('<!--app-head-->', head).replace('<!--app-html-->', html));
await rm(ssrDir, { recursive: true, force: true });

console.log(`[prerender] wrote ${htmlPath} (${(html.length / 1024).toFixed(1)} KiB of markup)`);
