import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function resolveSiteUrl() {
  const raw =
    process.env.VITE_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    '';
  if (!raw) return '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function absoluteOgUrlPlugin() {
  return {
    name: 'absolute-og-url',
    transformIndexHtml(html) {
      const siteUrl = resolveSiteUrl();
      if (!siteUrl) return html;
      const ogImageUrl = `${siteUrl}/images/cake-og.jpg`;
      return html
        .replaceAll('content="/images/cake-og.jpg"', `content="${ogImageUrl}"`)
        .replace(
          '<meta property="og:image:type"',
          `<meta property="og:url" content="${siteUrl}/" />\n    <meta property="og:image:secure_url" content="${ogImageUrl}" />\n    <meta property="og:image:type"`
        );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), absoluteOgUrlPlugin()],
})
