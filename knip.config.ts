import type { KnipConfig } from 'knip'

const config: KnipConfig = {
  workspaces: {
    '.': {
      entry: ['package.json', 'pawl.config.ts'],
      // Run by quality.yml, the commit hooks and pawl.config.ts, not imported by code.
      ignoreDependencies: ['@commitlint/config-conventional', '@santi020k/pawl-policy']
    },
    'apps/web': {
      entry: ['src/pages/**/*.astro', 'package.json', 'og.config.mjs'],
      project: ['src/**/*.{ts,astro}', 'tests/**/*.ts'],
      ignoreDependencies: ['tailwindcss', '@santi020k/astro-doctor']
    },
    'apps/api': {
      entry: ['wrangler.toml'],
      project: ['src/**/*.ts']
    },
    'packages/shared': {
      entry: ['package.json']
    }
  }
}

export default config
