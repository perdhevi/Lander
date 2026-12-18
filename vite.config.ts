import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Dev only: render the home page on the server for every request, the same way
// scripts/prerender.mjs does for the production build, so `npm run dev` shows
// the real page (the home page ships no client-side JavaScript).
function devPrerender(): Plugin {
  return {
    name: 'dev-prerender-home',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        if (!ctx.server || !html.includes('<!--app-html-->')) return html;
        const { render } = await ctx.server.ssrLoadModule('/src/entry-server.tsx');
        const { head, html: body } = await render();
        return html.replace('<!--app-head-->', head).replace('<!--app-html-->', body);
      },
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  server: { port: 3000 },
  preview: { port: 4173 },
  plugins: [
    react(),
    devPrerender(),
  ],
})
