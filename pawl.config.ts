import { definePolicy } from '@santi020k/pawl'

export default definePolicy({
  extends: '@santi020k/pawl-policy',
  packs: [
    'typescript',
    'astro',
    'tailwind',
    'playwright',
    'hono',
    'zod',
    'vitest',
    'markdown',
    'yaml',
    'jsonc',
    'pnpm'
  ],
  rules: {
    // Biome cannot see Astro's virtual modules or the default export of a .astro component.
    // `astro check` and `astro build` resolve every import.
    'import/no-unresolved': 'off'
  },
  overrides: [
    {
      files: ['apps/web/**/*.astro'],
      rules: { 'import/no-unresolved': 'off' }
    },
    {
      // The Worker logs its failures with the console, and Cloudflare keeps those logs.
      files: ['apps/api/src/**/*.ts'],
      rules: { 'no-console': 'off' }
    }
  ]
})
