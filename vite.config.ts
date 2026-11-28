import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function ogAbsoluteUrl(): Plugin {
  const host =
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
    process.env.URL ||
    '';
  const base = host.replace(/\/+$/, '');
  return {
    name: 'og-absolute-url',
    transformIndexHtml(html) {
      if (!base) return html;
      return html
        .replaceAll('content="/og-banner.jpg"', `content="${base}/og-banner.jpg"`)
        .replace('</head>', `    <meta property="og:url" content="${base}/" />\n  </head>`);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), ogAbsoluteUrl()],
  server: {
    port: 5240,
    strictPort: true,
  },
});

