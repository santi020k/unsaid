import { DAILY_LIMIT } from '@unsaid/shared'
import { defineMiddleware } from 'hono/handler'
import type { Bindings } from '../types.js'

export const rateLimiter = defineMiddleware<{ Bindings: Bindings }>(async (c, next) => {
  if (c.env.DISABLE_POST_RATE_LIMIT === 'true') {
    await next()

    return
  }

  const ip = c.req.header('CF-Connecting-IP') ?? 'unknown'
  const today = new Date().toISOString().split('T')[0]
  const key = `rate:${ip}:${today}`
  const raw = await c.env.RATE_LIMIT.get(key)
  const count = raw ? Number.parseInt(raw, 10) : 0

  if (count >= DAILY_LIMIT) {
    return c.json({ error: 'Daily limit reached. Come back tomorrow.' }, 429)
  }

  await c.env.RATE_LIMIT.put(key, String(count + 1), { expirationTtl: 86400 })

  await next()
})
