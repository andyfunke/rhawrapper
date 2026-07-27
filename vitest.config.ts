import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.{ts,tsx}'],
    exclude: ['workspaces/**', 'node_modules/**', 'web/**'],
    watch: false,
    testTimeout: 240_000,
    hookTimeout: 60_000,
  },
});
