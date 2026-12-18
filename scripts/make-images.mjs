// Generates public/og-image.png (1200×630), public/apple-touch-icon.png (180×180),
// public/favicon-32.png and public/favicon.svg. Text comes from src/data/content.ts.
// Screenshots are taken with a local headless Chrome or Edge; set CHROME_PATH to override.
//   npm run og
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createServer } from 'vite';

const root = resolve(fileURLToPath(import.meta.url), '../..');
const pub = resolve(root, 'public');

const vite = await createServer({ root, logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' });
const { profile, credentials } = await vite.ssrLoadModule('/src/data/content.ts');
await vite.close();

const chrome = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('No Chrome/Edge found; set CHROME_PATH');

const ACCENT = '#0f766e';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const initials = profile.name.split(' ').map((w) => w[0]).join('');

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${ACCENT}"/>
  <text x="32" y="42" text-anchor="middle" font-family="Segoe UI, system-ui, -apple-system, Helvetica, Arial, sans-serif"
        font-size="28" font-weight="700" fill="#ffffff" letter-spacing="-1">${initials}</text>
</svg>
`;

const aws = credentials.find((c) => c.title.startsWith('AWS Certified'));
const og = `<!doctype html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;width:1200px;height:630px;overflow:hidden}
  body{background:#f7f8f7;color:#141716;font-family:"Segoe UI",system-ui,-apple-system,Helvetica,Arial,sans-serif;
       display:flex;flex-direction:column;justify-content:space-between;padding:84px 96px;box-sizing:border-box;
       border-top:16px solid ${ACCENT}}
  .mark{width:84px;height:84px}
  h1{font-size:88px;line-height:1;letter-spacing:-3px;margin:40px 0 0;font-weight:800}
  p{font-size:34px;line-height:1.35;color:#4b5450;margin:24px 0 0;max-width:960px}
  footer{display:flex;justify-content:space-between;align-items:center;font-size:28px;color:#4b5450}
  footer b{color:${ACCENT}}
</style></head><body>
  <div>
    <img class="mark" src="data:image/svg+xml;base64,${Buffer.from(favicon).toString('base64')}" alt="">
    <h1>${esc(profile.name)}</h1>
    <p>${esc(profile.summary)}</p>
  </div>
  <footer><span>${esc(aws ? aws.title : '')}</span><b>perdhevi.com</b></footer>
</body></html>`;

const iconPage = (size) => `<!doctype html><html><head><style>html,body{margin:0;width:${size}px;height:${size}px;overflow:hidden;background:transparent}
  img{display:block;width:${size}px;height:${size}px}</style></head><body>
  <img src="data:image/svg+xml;base64,${Buffer.from(favicon).toString('base64')}" alt=""></body></html>`;

const dir = await mkdtemp(join(tmpdir(), 'lander-img-'));
async function shot(html, out, w, h, transparent = false) {
  const file = join(dir, `${w}x${h}.html`);
  await writeFile(file, html);
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--user-data-dir=${join(dir, 'profile')}`,
    ...(transparent ? ['--default-background-color=00000000'] : []),
    `--window-size=${w},${h}`, `--screenshot=${out}`, pathToFileURL(file).href,
  ], { stdio: 'ignore' });
  console.log(`[images] ${out}`);
}

try {
  await writeFile(resolve(pub, 'favicon.svg'), favicon);
  await shot(og, resolve(pub, 'og-image.png'), 1200, 630);
  await shot(iconPage(180), resolve(pub, 'apple-touch-icon.png'), 180, 180);
  await shot(iconPage(32), resolve(pub, 'favicon-32.png'), 32, 32, true);
} finally {
  await rm(dir, { recursive: true, force: true });
}
