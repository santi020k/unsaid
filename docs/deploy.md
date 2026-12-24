# Publishing the demo

The site is a folder of static files that Cloudflare serves from a Worker named `unsaid`. There is no Worker script, so
it has no bindings, secrets or runtime to keep up to date. It can stay online without maintenance.

`apps/api` is not part of this. The posting service has ended and must not be deployed again. See
[its README](../apps/api/README.md) for what it did.

## Publish a change

You need access to the Cloudflare account that owns `unsaid.santi020k.com`. From a clean checkout of the commit to
publish:

```sh
pnpm install --frozen-lockfile
pnpm verify
pnpm test
pnpm exec quality deploy run --target web
```

`quality deploy run` builds the site, writes the commit to `release.json`, uploads the files with Wrangler, and checks
the live pages. To upload without Quality, run `pnpm deploy:web`.

[`deploy.yml`](../.github/workflows/deploy.yml) does the same for every push to `main` that changes the site. It reads
the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets of the `production` environment. GitHub Actions do not
run while the repository is archived, so publish from a local checkout or unarchive it first.

## What Cloudflare serves

| Part                                                 | Source                                                                   |
| ---------------------------------------------------- | ------------------------------------------------------------------------ |
| Pages, 404 pages in both languages, `llms.txt`       | `apps/web/src/pages`                                                     |
| Security and cache headers                           | [`apps/web/public/_headers`](../apps/web/public/_headers)                |
| Redirects from files that earlier versions published | [`apps/web/public/_redirects`](../apps/web/public/_redirects)            |
| Trailing slashes and missing pages                   | `html_handling` and `not_found_handling` in [`wrangler.jsonc`][wrangler] |
| The `unsaid.santi020k.com` domain and `www` redirect | The Cloudflare dashboard. Deploying does not change them                 |

Pages send `Cache-Control: no-transform`. It stops Cloudflare from adding its Web Analytics script, which the privacy
page rules out and the Content Security Policy would block anyway.

## Why the shared Site shell is not used

[`@santi020k/site`](https://site.santi020k.com) is in the root `package.json` for its `/verify` audit only, which
`pnpm audit:site` runs on the build. The demo keeps its own layout for two reasons. Site 1.0.0 builds its Astro shell on
Lumen UI 6, while this site uses Lumen UI 7. The shell also switches between light and dark and writes its navigation in
English, and Unsaid is a dark-only site in two languages.

## Check the result

```sh
curl -s https://unsaid.santi020k.com/release.json
pnpm --filter @unsaid/web exec santi-og inspect https://unsaid.santi020k.com/
```

Lighthouse and PageSpeed Insights report that `robots.txt` cannot be read and give SEO a score of 92. They fetch the file
from inside the page, and the policy blocks that like any other connection. Search engines read the file directly, so
nothing is wrong, and `connect-src 'none'` must stay.

To go back to an earlier version, run `pnpm --filter @unsaid/web exec wrangler rollback`.

[wrangler]: ../apps/web/wrangler.jsonc
