import { defineConfig } from 'vitest/config'

// Kept separate from vite.config.ts so the unit suite's jsdom setup does not
// depend on the React plugin's browser-oriented config.
export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
})
