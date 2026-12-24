<h1 align="center">
  <a href="https://unsaid.santi020k.com/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="apps/web/src/assets/wordmark.webp">
      <img src="docs/assets/readme/wordmark.svg" alt="Unsaid" width="300">
    </picture>
  </a>
</h1>

<p align="center">
  <strong>The things everyone knows. The things nobody says.</strong><br>
  A bilingual experiment in anonymous writing.
</p>

<p align="center">
  <a href="https://unsaid.santi020k.com/">Open the demo</a>
  ·
  <a href="https://unsaid.santi020k.com/es/">Demo en español</a>
  ·
  <a href="https://santi020k.com/portfolio/unsaid/">Project notes</a>
  ·
  <a href="#run-it-locally">Run it locally</a>
</p>

> [!NOTE]
> **Unsaid is archived.** Posting ended in 2026 and the repository gets no new features. The demo stays online, and no
> other app replaces it.

[![The Unsaid home page: the headline, the writing form and a private preview above sample posts](docs/assets/readme/demo.webp)](https://unsaid.santi020k.com/)

## What it was

I built Unsaid between April and June 2026 to learn by doing. The product was small on purpose: people could post a short
observation with no name attached and read what others had left. It gave me a real place to try AI-assisted development,
automatic content checks, and translation between English and Spanish.

| Still works                                                 | Ended                                 |
| ----------------------------------------------------------- | ------------------------------------- |
| Reading sample posts in English and Spanish                 | Publishing posts and the public feed  |
| Previewing your own text as a post, inside your browser tab | Automatic translation and spam checks |
| The source code and tests of both the demo and the service  | The posting service and its database  |

## Your text stays in the page

The demo has no server behind it. What you type is never sent, saved in the browser, or added to an address, and it is
cleared when you leave the page. The site has no analytics or cookies. Its Content Security Policy blocks every connection
a script could open, and [browser tests](apps/web/tests/privacy.spec.ts) check these claims in both languages.

## What is in the repository

| Path                                 | What it holds                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------- |
| [`apps/web`](apps/web)               | The demo: a static [Astro](https://astro.build) site with Tailwind CSS, served by Cloudflare      |
| [`apps/api`](apps/api)               | The original posting service, kept as history: Hono, D1, KV rate limits, Turnstile and Workers AI |
| [`packages/shared`](packages/shared) | Types and limits both apps use                                                                    |
| [`docs/brand.md`](docs/brand.md)     | Voice, colors and type                                                                            |
| [`docs/deploy.md`](docs/deploy.md)   | How the demo is published                                                                         |

## Run it locally

You need Node.js 22.23.4 or newer and pnpm 12.30.1.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321/) for English or [localhost:4321/es/](http://localhost:4321/es/) for Spanish.

The checks need the [Quality](https://quality.santi020k.com) CLI, which installs with the other packages:

```sh
pnpm --filter @unsaid/web run test:install
pnpm verify
pnpm check
pnpm test
```

`pnpm test` runs the browser tests against the built site and the tests of the original service.

## License

[MIT](LICENSE). Copyright 2026 [Santiago Molina](https://santi020k.com/).
