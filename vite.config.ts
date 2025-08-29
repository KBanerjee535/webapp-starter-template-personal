import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import viteTsconfigPaths from 'vite-tsconfig-paths';
import eslint from 'vite-plugin-eslint';
import { VitePWA } from 'vite-plugin-pwa';
import { reactScopedCssPlugin } from 'rollup-plugin-react-scoped-css';

export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler', // or "modern"
      },
    },
  },
  // depending on your application, base can also be "/"
  base:'/',
  plugins: [
    react(),
    viteTsconfigPaths(),
    eslint(),
    reactScopedCssPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt', 'apple-touch-icon.png'],
      manifest: {
        start_url: '/',
        name: 'SassKit',
        short_name: 'SassKit',
        description: 'SassKit - React Admin Dashboard',
        theme_color: '#DDDDDD',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{tsx,ts,js,css,html,ico,png,svg}'],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  server: {
    host: '0.0.0.0',
    // this ensures that the browser opens upon server start
    open: true,
    // this sets a default port to 3000
    port: 3020,
  },
});
