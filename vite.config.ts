import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { host: true, port: 5173 },
  plugins: [
    react(),
    VitePWA({
      // "prompt": a nova versão só entra quando a pessoa tocar em "Atualizar".
      // Evita recarregar a página no meio de um lançamento financeiro.
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        id: '/',
        name: 'Assistência de Contas',
        short_name: 'Contas',
        description: 'Contas a pagar, dívidas, compras parceladas e histórico financeiro.',
        lang: 'pt-BR',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: '#0D1117',
        background_color: '#0D1117',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Só o "casco" do app é guardado pelo service worker.
        // Respostas da API do Supabase NUNCA são cacheadas aqui (dados financeiros
        // ficam apenas no cache de leitura do TanStack Query, apagado ao sair).
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: '/index.html',
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
