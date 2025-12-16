/* eslint-env node */
import { fileURLToPath, URL } from 'node:url'
import process from 'node:process'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig(() => {
  // Check which build target we want (defaults to 'widget')
  // We can pass this via env var: LIB_NAME=controls vite build
  const libName = process.env.LIB_NAME || 'widget'

  const entry = libName === 'controls' ? 'src/entry-controls.js' : 'src/entry-widget.js'

  const fileName = libName === 'controls' ? 'xalt-controls.js' : 'xalt-widget.js'

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
    build: {
      emptyOutDir: false, // Don't delete previous build (so we can keep both files)
      lib: {
        entry: entry,
        name: libName === 'controls' ? 'XaltControls' : 'XaltWidget',
        formats: ['iife'],
        fileName: () => fileName,
      },
    },
  }
})
