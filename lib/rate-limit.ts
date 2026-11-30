import { Redis } from '@upstash/redis'
import { Ratelimit } from '@upstash/ratelimit'
import { createHash } from 'node:crypto'
import { isIP } from 'node:net'

let limiter: Ratelimit | undefined

function getLimiter() {
  if (!limiter) {
    const redis = Redis.fromEnv()

    const environment =
      process.env.VERCEL_ENV || 'local'

    limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, '15 m'),
      analytics: false,
      prefix: `vegamitra:contact:${environment}`,
      timeout: 5000,
    })
  }

  return limiter
}

export function getClientIP(request: Request): string {
  if (process.env.VERCEL === '1') {
    const ip = request.headers
      .get('x-vercel-forwarded-for')
      ?.split(',')[0]
      ?.trim()

    if (ip && isIP(ip)) {
      return ip
    }

    return 'unknown'
  }

  return 'local'
}

export async function checkRateLimit(ip: string) {
  const identifier = createHash('sha256')
    .update(ip)
    .digest('hex')

  const result = await getLimiter().limit(identifier)

  if (result.reason === 'timeout') {
    throw new Error('Rate limiter timeout')
  }

  return {
    success: result.success,
    limit: result.limit,
    remaining: result.remaining,
    reset: result.reset,
    retryAfter: Math.max(
      1,
      Math.ceil((result.reset - Date.now()) / 1000)
    ),
  }
}
