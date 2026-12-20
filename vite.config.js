import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'Assenze ADISU',
        short_name: 'Calendario Assenze Adisu',
        description: 'Tieni traccia delle tue assenze nelle residenze ADISU',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'Icon.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'Icon.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
})
