<h1 align="center">
  <a href="https://unsaid.santi020k.com/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="apps/web/public/logo-simple-cropped-transparent.webp">
      <img src="docs/assets/readme/wordmark.svg" alt="Unsaid" width="300">
    </picture>
  </a>
</h1>

<p align="center">
  <strong>A bilingual experiment in anonymous writing.</strong>
</p>

<p align="center">
  <a href="https://unsaid.santi020k.com/">Try it in English</a> ·
  <a href="https://unsaid.santi020k.com/es/">Try it in Spanish</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="https://santi020k.com/projects/">More projects</a>
</p>

> **Archived project.** The public demo preserves the reading and writing
> experience with sample posts and a private preview.

I built Unsaid to get hands-on experience with AI in a small product. The
premise was simple. What would people write if a short observation could
stand on its own without a name attached? That gave me a concrete way to
explore bilingual content, automated translation, and how an anonymous feed
might handle spam and moderation.

I kept the demo after the experiment ended so people could still try the
experience and see how the original system was built.

[![The Unsaid writing form, a private draft preview, and sample observations](docs/assets/readme/demo.webp)](https://unsaid.santi020k.com/)

## Try the writing demo

1. Browse the sample posts in English or Spanish.
2. Write a short observation and select **Preview privately**.
3. Read it as a card in the feed. The preview stays on the current page and
   clears when you leave or reload it.

The displayed posts are samples. Your preview text stays in the browser.

## Run locally

Use Node.js 22.23.4 or newer and pnpm 12.30.1.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321/) for English or
[localhost:4321/es](http://localhost:4321/es/) for Spanish. The browser demo
runs with the web workspace alone.

### Verify the project

```sh
pnpm --filter @unsaid/web exec playwright install chromium
quality check
pnpm check
pnpm test
pnpm build
```

## What the archive preserves

| Path                                 | Purpose                                                                                                                   |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| [`apps/web`](apps/web)               | Static Astro and Tailwind CSS demo served by Cloudflare Workers.                                                          |
| [`apps/api`](apps/api)               | Original Hono service for public posting, with D1 storage, KV rate limits, Turnstile checks, and Workers AI integrations. |
| [`packages/shared`](packages/shared) | Shared TypeScript types and content limits.                                                                               |

### Publish the web demo

```sh
pnpm deploy:web
```

The public demo uses [`apps/web/wrangler.jsonc`](apps/web/wrangler.jsonc).
The original posting service remains in the repository as project history.

Built by [Santiago Molina](https://santi020k.com/). Released under the
[MIT License](LICENSE).
