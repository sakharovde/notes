import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@notes/core': fileURLToPath(new URL('../../packages/core/src/index.ts', import.meta.url)),
      '@notes/connectors': fileURLToPath(new URL('../../packages/connectors/src/index.ts', import.meta.url)),
      '@notes/editor': fileURLToPath(new URL('../../packages/editor/src/index.ts', import.meta.url)),
      '@notes/ui': fileURLToPath(new URL('../../packages/ui/src/index.ts', import.meta.url)),
    },
  },
  plugins: [react()],
})
