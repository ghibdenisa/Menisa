import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'menisa-api',
      async configureServer(devServer) {
        const entry = resolve(devServer.config.root, 'server/index.js')
        const { startApi } = await import(pathToFileURL(entry).href)
        const server = startApi()
        devServer.httpServer?.once('close', () => server.close())
      },
    },
  ],
  server: { proxy: { '/api': 'http://localhost:3001' } },
})
