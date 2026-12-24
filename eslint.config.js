import markdown from '@eslint/markdown'
import { eslint } from '@santi020k/pawl'

// Pawl runs this file, so there is no separate ESLint setup to maintain. Biome does the formatting and most of
// the linting. ESLint adds the framework packs Biome has no rules for: type-aware TypeScript, Astro, Tailwind,
// Playwright, Hono, Zod, Vitest, Markdown, YAML, JSONC and pnpm. Change rules in pawl.config.ts, not here.
// @santi020k/pawl-eslint brings ESLint and every plugin except the Markdown one.
export default eslint({ root: import.meta.dirname, plugins: { markdown } })
