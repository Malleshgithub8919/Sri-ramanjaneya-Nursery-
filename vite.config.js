import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { DEFAULT_SITE_URL } from './src/seo/siteConfig.js'

const configuredSiteUrl = new URL(process.env.VITE_SITE_URL || DEFAULT_SITE_URL)

if (configuredSiteUrl.protocol !== 'https:') {
  throw new Error('VITE_SITE_URL must use HTTPS.')
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __SITE_URL__: JSON.stringify(configuredSiteUrl.origin),
  },
  ssr: {
    noExternal: ['react-router-dom', 'react-router'],
    resolve: {
      conditions: ['import', 'module', 'browser'],
    },
  },
  server: { host: true },
})
