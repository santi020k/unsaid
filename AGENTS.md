# Unsaid repository instructions

Unsaid is an **archived** project. The public site at https://unsaid.santi020k.com is a static demo with sample posts
and a private preview. Nothing is published, stored or sent. The original posting service has ended.

## What must stay true

- The demo never stores or sends what a visitor writes: no requests, cookies, browser storage or analytics. The Content
  Security Policy in `apps/web/public/_headers` blocks connections, and `apps/web/tests/privacy.spec.ts` checks the
  claim in both languages. Keep the policy, the tests and the privacy page in agreement.
- Only `apps/web` is deployed. It is static, so there is no Worker script, binding or secret.
- `apps/api` is project history. Keep it compiling and its tests passing. Never deploy it, run its remote migrations,
  or create its D1 database, KV namespace or Turnstile widget again.
- Every string exists in English and Spanish in `apps/web/src/i18n/ui.ts`. Spanish is natural Latin American Spanish.
- Do not add accounts, tracking, or a claim that the service is open. No other app replaces Unsaid.
- Public addresses keep working: the six pages, their redirects without a trailing slash, and the files listed in
  `apps/web/public/_redirects`.

## Layout

| Path                             | What it holds                                                                             |
| -------------------------------- | ----------------------------------------------------------------------------------------- |
| `apps/web/src/lib/seo.ts`        | Titles, descriptions, languages and social images of every page                           |
| `apps/web/src/components/pages/` | One component per page, shared by both languages. Files in `src/pages/` only pick one     |
| `apps/web/src/styles/partials/`  | Tailwind CSS 4 tokens and utilities. Use a token, never a hex value, in templates         |
| `apps/web/src/brand/eye-mark.ts` | The mark. `public/favicon.svg` and the social images draw the same paths                  |
| `apps/web/og.config.mjs`         | Social images and icons. `pnpm --filter @unsaid/web generate:og` writes them to `public/` |
| `apps/api/README.md`             | What the original service did and how it was built                                        |
| `docs/brand.md`                  | Voice, colors and type                                                                    |
| `docs/deploy.md`                 | How the static site is published                                                          |

## Working here

- Use the Node.js version in `.node-version` and the pnpm version in `package.json`.
- The policy allows no inline scripts or styles, so avoid `is:inline`, `define:vars` and `style` attributes.
- `pnpm test` runs the browser tests against the built site through Wrangler, with its real headers, redirects and 404
  pages.
- `pawl check` is the only lint command. Biome formats and does most of the linting. Pawl also runs ESLint, through
  `eslint.config.js`, for the framework packs Biome has no rules for. Change rules in `pawl.config.ts`.
- `tsc` is TypeScript 7 (`typescript-7` in the catalog). It has no JavaScript API, so `typescript` resolves to
  Microsoft's TypeScript 6 package for `astro check` and typescript-eslint. Drop the alias once those tools support 7.
- Biome stays on the exact version Pawl supports. Upgrade the two together.

## Code quality

- Run `quality doctor` after changing quality tooling or `quality.yml`.
- Run `quality hooks status` after changing hook steps and `quality hooks install`
  once after cloning the repository. Use `quality pull` to run the pre-pull gate.
- Run `quality check --changed` for fast feedback while editing.
- Run the complete `quality check` before handoff.
- Treat every reported diagnostic as work to resolve.
- Use `quality fix` only when modifications are intended, then inspect its changes.
- Do not bypass configured checks or weaken `quality.yml` merely to obtain a passing result.
- Keep Git hook behavior in `quality.yml`; do not add a package-manager-specific hook manager.

## Pull requests

- Open or edit a pull request only when the user asks.
- Fill in the repository's pull request template, such as
  `.github/PULL_REQUEST_TEMPLATE.md`, and keep every heading.
- Write the summary from the branch itself, compared with its base branch, such as
  `git log --oneline origin/main..HEAD` and `git diff origin/main...HEAD`. Say what
  changed for users and why.
- When the repository has `quality-impact.json`, run
  `quality impact plan --base origin/main` to see which checks the change affects.
- Report a check as passed only after you see it pass on the final commit.
  List every other check as not run, with the reason.
- When `quality.yml` has a `release` section, run
  `quality release status --since origin/main`. Mention a change file only when one
  describes this change.
- Pass the body from a file, such as `gh pr create --body-file`, instead of inlining
  it in the command.

<!-- commitprompt:start -->
## Commit generation

- Inspect the repository instructions, status, staged diff, and unstaged diff
  before proposing a commit message.
- Do not stage files unless the user explicitly asks you to.
- Run `commitprompt types --json`, `commitprompt scopes --json`, and
  `commitprompt instructions --json` to load the repository rules.
- Pass all six structured fields to `commitprompt format --json`, then validate
  the exact message with `commitprompt validate --json`.
- Only run `commitprompt commit --yes --json` when the user explicitly
  authorizes a commit. Never stage unrelated files or bypass Git hooks.
- Review messages generated by Zed or VS Code. The `commit-msg` hook is the
  final authority and rejected messages must be corrected, not forced through.
<!-- commitprompt:end -->
