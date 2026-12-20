import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://thrytes.vercel.app',
  compressHTML: true,
  // Dev only: lets temporary tunnel hosts (Cloudflare/localhost.run/etc.)
  // reach the local preview when sharing it.
  vite: {
    server: {
      allowedHosts: true,
    },
  },
});
