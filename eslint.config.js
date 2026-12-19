import { eslint } from '@santi020k/pawl'
import noOnlyTests from 'eslint-plugin-no-only-tests'
import unusedImports from 'eslint-plugin-unused-imports'

// ESLint runs the Pawl packs Biome can't cover. Change rules in pawl.config.ts, not here.
// The policy locks two rules that ESLint needs a plugin for, so they are registered here.
export default eslint({
  root: import.meta.dirname,
  plugins: { 'no-only-tests': noOnlyTests, 'unused-imports': unusedImports }
})
