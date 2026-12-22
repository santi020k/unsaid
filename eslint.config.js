import markdown from '@eslint/markdown'
import { eslint } from '@santi020k/pawl'
import noOnlyTests from 'eslint-plugin-no-only-tests'
import unusedImports from 'eslint-plugin-unused-imports'

// ESLint runs the Pawl packs Biome can't cover. Change rules in pawl.config.ts, not here.
// The toolkit supplies the other packs. This project provides Markdown and the two plugins used by locked rules.
export default eslint({
  root: import.meta.dirname,
  plugins: { markdown, 'no-only-tests': noOnlyTests, 'unused-imports': unusedImports }
})
