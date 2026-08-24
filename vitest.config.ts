import { defineConfig } from 'vitest/config'

// Vitest runs the pure-function suite in a jsdom environment. It is kept
// separate from vite.config.ts to avoid mixing Vitest's bundled Vite types
// with the project's Vite 8 plugin types.
export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
})
