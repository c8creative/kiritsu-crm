import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import brand from './brand.json'

export default defineConfig({
  plugins: [
    react(),
    {
      // Puts the name and tab icon from brand.json into index.html
      name: 'brand',
      transformIndexHtml: (html) =>
        html.replace(/%BRAND_NAME%/g, brand.appName).replace(/%BRAND_ICON%/g, brand.icon),
    },
  ],
  server: {
    port: 5173,
  },
})
