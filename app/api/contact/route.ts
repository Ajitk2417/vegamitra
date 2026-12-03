
import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { createZohoLead } from '@/lib/zoho-crm'
import {
  getClientIP,
  checkRateLimit,
} from '@/lib/rate-limit'

export const runtime = 'nodejs'

const MAX_BODY_SIZE = 16 * 1024

function response(
  error: string,
  status: number,
  headers: Record<string, string> = {}
) {
  return NextResponse.json(
    { error },
    {
      status,
      headers: {
        'Cache-Control': 'no-store',
        ...headers,
      },
    }
  )
}

function clean(value: unknown): string {
  return typeof value === 'string'
    ? value.trim()
    : ''
}

async function readLimitedBody(request: Request) {
  const reader = request.body?.getReader()

  if (!reader) return ''

  const decoder = new TextDecoder()
  let total = 0
  let text = ''

  try {
    while (true) {
      const { done, value } = await reader.read()

      if (done) break

      total += value.byteLength

      if (total > MAX_BODY_SIZE) {
        await reader.cancel()
        throw new RangeError('Body too large')
      }

      text += decoder.decode(value, {
        stream: true,
      })
    }

    return text + decoder.decode()
  } finally {
    reader.releaseLock()
  }
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get('origin')

    const allowedOrigins = [
      'https://vegamitra.com',
      'https://www.vegamitra.com',
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      process.env.CONTACT_ALLOWED_ORIGIN,
    ].filter(Boolean)

    if (origin && !allowedOrigins.includes(origin)) {
      return response('Request not allowed.', 403)
    }

    if (
      !request.headers
        .get('content-type')
        ?.toLowerCase()
        .startsWith('application/json')
    ) {
      return response('Unsupported content type.', 415)
    }

    const ip = getClientIP(request)

    try {
      const rateLimit = await checkRateLimit(ip)

      if (!rateLimit.success) {
        return response(
          'Too many requests. Please try again later.',
          429,
          {
            'Retry-After': String(rateLimit.retryAfter),
            'X-RateLimit-Limit': String(rateLimit.limit),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': String(
              Math.ceil(rateLimit.reset / 1000)
            ),
          }
        )
      }
    } catch {
      console.error('Distributed rate limiter unavailable')

      return response(
        'Contact service temporarily unavailable.',
        503,
        { 'Retry-After': '60' }
      )
    }

    const contentLength = Number(
      request.headers.get('content-length') || 0
    )

    if (contentLength > MAX_BODY_SIZE) {
      return response('Request is too large.', 413)
    }

    let body

    try {
      const raw = await readLimitedBody(request)
      body = JSON.parse(raw)
    } catch (error) {
      if (error instanceof RangeError) {
        return response('Request is too large.', 413)
      }

      return response('Invalid request data.', 400)
    }

    if (
      !body ||
      typeof body !== 'object' ||
      Array.isArray(body)
    ) {
      return response('Invalid request data.', 400)
    }

    // Privacy consent validation
    if (body.privacyConsent !== true) {
      return response(
        'Privacy consent is required.',
        400
      )
    }

    const fields = [
      'name',
      'company',
      'email',
      'phone',
      'service',
      'budget',
      'message',
      'website',
    ]

    for (const field of fields) {
      if (
        body[field] !== undefined &&
        typeof body[field] !== 'string'
      ) {
        return response('Invalid field data.', 400)
      }
    }

    const name = clean(body.name)
    const company = clean(body.company)
    const email = clean(body.email)
    const phone = clean(body.phone)
    const service = clean(body.service)
    const budget = clean(body.budget)
    const message = clean(body.message)
    const website = clean(body.website)

    // Honeypot protection
    if (website) {
      return response('Invalid submission.', 400)
    }

    // Required fields
    if (
      !name ||
      !email ||
      !phone ||
      !service ||
      !message
    ) {
      return response(
        'Please complete all required fields.',
        400
      )
    }

    // Input length validation
    if (
      name.length < 2 ||
      name.length > 100 ||
      company.length > 150 ||
      email.length > 254 ||
      phone.length > 25 ||
      service.length > 150 ||
      budget.length > 100 ||
      message.length < 10 ||
      message.length > 3000
    ) {
      return response(
        'Please check the length of your input.',
        400
      )
    }

    // Email validation
    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      return response(
        'Please enter a valid email address.',
        400
      )
    }

    // Phone validation
    const phonePattern = /^\+?[0-9\s()-]+$/
    const phoneDigits = phone.replace(/\D/g, '')

    if (
      !phonePattern.test(phone) ||
      phoneDigits.length < 10 ||
      phoneDigits.length > 15
    ) {
      return response(
        'Please enter a valid phone number.',
        400
      )
    }

    // Reject control characters in single-line fields
    const singleLineFields = [
      name,
      company,
      email,
      phone,
      service,
      budget,
    ]

    if (
      singleLineFields.some((value) =>
        /[\u0000-\u001F\u007F]/.test(value)
      )
    ) {
      return response('Invalid input.', 400)
    }

    // Cloudflare Turnstile verification
    const turnstileToken = clean(body.turnstileToken)
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY

    if (!turnstileSecret) {
      console.error('Turnstile configuration missing')

      return response(
        'Security verification temporarily unavailable.',
        503
      )
    }

    if (!turnstileToken || turnstileToken.length > 2048) {
      return response(
        'Please complete the security verification.',
        400
      )
    }

    const testSecret =
      '1x0000000000000000000000000000000AA'

    const isTestKey = turnstileSecret === testSecret

    if (isTestKey && process.env.VERCEL_ENV) {
      return response(
        'Security verification configuration invalid.',
        503
      )
    }

    try {
      const verification = await fetch(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            secret: turnstileSecret,
            response: turnstileToken,
          }),
          cache: 'no-store',
          signal: AbortSignal.timeout(8000),
        }
      )

      if (!verification.ok) {
        return response(
          'Security verification temporarily unavailable.',
          503
        )
      }

      const result = await verification.json()

      if (result.success !== true) {
        return response(
          'Security verification failed. Please try again.',
          403
        )
      }

      if (
        !isTestKey &&
        (
          result.action !== 'contact' ||
          !['vegamitra.com', 'www.vegamitra.com']
            .includes(result.hostname)
        )
      ) {
        return response(
          'Security verification failed.',
          403
        )
      }
    } catch {
      console.error('Turnstile verification unavailable')

      return response(
        'Security verification temporarily unavailable.',
        503
      )
    }

    const apiKey = process.env.RESEND_API_KEY
    const from = process.env.CONTACT_FROM_EMAIL
    const to = process.env.CONTACT_TO_EMAIL

    if (!apiKey || !from || !to) {
      console.error('Contact email configuration missing')

      return response(
        'Contact service temporarily unavailable.',
        503
      )
    }

    const resend = new Resend(apiKey)

    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: 'New Vegamitra Website Enquiry',

      text: `
NEW VEGAMITRA BUSINESS ENQUIRY

Name: ${name}
Company: ${company || 'Not provided'}
Email: ${email}
Phone: ${phone}
Service: ${service}
Budget: ${budget || 'Not specified'}

PRIVACY CONSENT
--------------------
Consent provided: Yes
Consent purpose: Responding to business enquiry
Policy version: November 2026 pre-launch draft
Received at (UTC): ${new Date().toISOString()}

PROJECT REQUIREMENTS
--------------------

${message}

--------------------
Submitted through Vegamitra Technologies website.
      `.trim(),
    })

    if (error) {
      console.error('Contact email delivery failed')

      return response(
        'Unable to deliver enquiry. Please try again.',
        502
      )
    }

    // Zoho CRM integration
    // Email remains the primary enquiry delivery channel.
    try {
      await createZohoLead({
        name,
        company,
        email,
        phone,
        service,
        budget,
        message,
      })

      console.info('Zoho CRM lead created successfully')
    } catch (error) {
      console.error(
        'Zoho CRM integration failed:',
        error instanceof Error
          ? error.message
          : 'Unknown error'
      )
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Enquiry submitted successfully.',
      },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    )
  } catch {
    console.error('Contact API request failed')

    return response(
      'Something went wrong. Please try again.',
      500
    )
  }
}
