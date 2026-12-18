# Lander

My personal portfolio site, live at **[perdhevi.com](https://perdhevi.com)**.

A text-first, single-page portfolio for recruiters and hiring managers: hero, at-a-glance proof, featured projects, the Lander game, experience, certifications, writing and contact. The home page is rendered to static HTML at build time, so every word is in the HTML before any JavaScript runs.

## What's inside

- **React 18 + TypeScript**, bundled by **Vite 5**.
- **All copy** lives in [`src/data/content.ts`](src/data/content.ts): profile, proof strip, projects, experience, certifications, SEO text and links. Change the words there, not in the layout code.
- **Layout**: [`src/site/Page.tsx`](src/site/Page.tsx). **Styles**: [`src/styles/site.css`](src/styles/site.css) (system fonts, one teal accent, light and dark via `prefers-color-scheme`, no animation).
- **Prerendering**: [`src/entry-server.tsx`](src/entry-server.tsx) renders the page plus `<title>`, meta description, canonical, Open Graph/Twitter tags and JSON-LD `Person`. [`scripts/prerender.mjs`](scripts/prerender.mjs) writes that into `dist/index.html` after the Vite build and inlines the stylesheet. The home page ships no JavaScript of its own; `npm run dev` renders it the same way on every request.
- **Writing** is pulled from the WordPress blog (`blog.perdhevi.com`) at build time. If the feed can't be reached, the build still succeeds and the section links to the blog only.
- **Shelf**: web apps, games and interactive explainers (the 2022 Lander game, *From one neuron to attention*) live in the separate **shelf-web** repo at [shelf.perdhevi.com](https://shelf.perdhevi.com/). This page links there.

### TODO markers

Copy that doesn't exist yet is written in `content.ts` as a string starting with `TODO`. The page renders it as a dashed "TODO" marker, so it's visible rather than silently shipped. List them with:

```bash
npm run todos
```

### The game

The 2022 Three.js lander game that used to sit in the middle of this page now lives in the [shelf-web](https://github.com/perdhevi/shelf-web) repo under `apps/lander/`, and is hosted at [shelf.perdhevi.com/lander/](https://shelf.perdhevi.com/lander/). Its Unreal Engine remake, *Landed*, is on [itch.io](https://perdhevi1.itch.io/landed). This page shows it as a card under "Published apps and experiments".

## Run it locally

```bash
npm install
npm run dev      # dev server at http://localhost:3000/
npm run build    # type-check, build, prerender into dist/
npm run preview  # serve the production build at http://localhost:4173/
npm run og       # regenerate public/og-image.png and the favicons (needs local Chrome or Edge)
npm run todos    # list copy still marked TODO in content.ts
```

## Images

`npm run og` builds the social card (`public/og-image.png`, 1200×630), `favicon.svg`, `favicon-32.png` and `apple-touch-icon.png` from the name and summary in `content.ts`, using a local headless Chrome or Edge (set `CHROME_PATH` to point at another browser). Commit the generated files.

Project cards in "Published apps and experiments" have a media slot: add `media: { src, alt, width, height }` to the entry in `content.ts` (put the GIF or screenshot in `public/`). Without it, the card shows a placeholder.

## FAQ bot

The home page loads a local copy of the FAQ bot widget from `public/js/faq-widget.js`.
Its animated avatar opens chat in the bottom-right corner. The API address is set by
`data-api` in `index.html`, currently `https://jack.perdhevi.com`.

Deploy the bot API separately and allow `https://perdhevi.com` in its `CORS_ORIGINS`
(add `https://www.perdhevi.com` if that origin is also served). For local testing,
allow the exact dev-server origin too, such as `http://localhost:3000`; otherwise the
widget logs a CORS error in the console (which also costs a few Lighthouse
Best Practices points locally). For a local API, temporarily set `data-api` to
`http://localhost:8000`. Never put the bot's admin token in the landing page.

When the bot widget changes, copy `static/widget.js` from the faq-bot repo
(for example `../faq-bot/static/widget.js` if both repos sit side by side) over
`public/js/faq-widget.js`, update the script's version query in `index.html`, and
rebuild/redeploy this site. The production build copies the widget into `dist/js/`.

## How it was built

- **2022:** the original React page and the Three.js game, written by hand while learning Three.js.
- **2026:** redesigned with Claude Code, first into a modernist layout, then into this text-first portfolio; the game moved out to shelf-web (`apps/lander/`).

## License

[LGPL-2.1](LICENSE)
