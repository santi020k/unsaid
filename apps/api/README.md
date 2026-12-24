# The original Unsaid API

> **Project history.** This service has ended. The public demo does not use it. Do not deploy it or create its
> database again.

The API behind the first version of Unsaid, built with [Hono](https://hono.dev) on Cloudflare Workers. It stays here,
with its tests, to show how anonymous posting worked.

| Route             | What it did                                                            |
| ----------------- | ---------------------------------------------------------------------- |
| `GET /api/posts`  | Returned the public feed, one page at a time, in the reader's language |
| `POST /api/posts` | Checked a new post, stored it, and queued its translation when enabled |
| `GET /api/health` | Reported that the Worker was running                                   |

Every new post passed these steps, in this order:

1. **Turnstile** confirmed that the request came from a person.
2. **A rate limit** in KV allowed three posts per address each day. The counter expired after 24 hours, and the database
   never held an IP address.
3. **Validation** kept posts between 10 and 280 characters and could ask a Workers AI model to reject spam.
4. **Storage** in D1 saved the text, its language and the time. Workers AI could add a translation as a linked post.

The two Workers AI steps were optional and off by default. [`migrations/`](migrations) holds the schema and the starter
posts written for the launch. [`wrangler.toml`](wrangler.toml) keeps placeholder resource IDs on purpose.

## Run the checks

From the repository root:

```sh
pnpm --filter @unsaid/api check
pnpm --filter @unsaid/api test
pnpm --filter @unsaid/api build
```

`build` bundles the Worker with a Wrangler dry run. It uploads nothing.
