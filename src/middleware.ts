import { NextRequest, NextResponse } from 'next/server'

// ============================================
// Constants
// ============================================

const ADMIN_SECRET = process.env.ADMIN_TOKEN || 'al-noor-admin-2026-secure-token'
const TOKEN_EXPIRY_MS = 24 * 60 * 60 * 1000 // 24 hours
const MAX_BODY_SIZE = 10 * 1024 * 1024 // 10MB

// Rate limit configuration
const RATE_LIMITS: Record<string, { max: number; windowMs: number }> = {
  admin: { max: 100, windowMs: 60 * 1000 },           // 100 req/min for admin APIs
  login: { max: 5, windowMs: 60 * 1000 },              // 5 req/min for login
  public_contact: { max: 30, windowMs: 60 * 1000 },    // 30 req/min for contact form
  public_newsletter: { max: 30, windowMs: 60 * 1000 }, // 30 req/min for newsletter
}

// ============================================
// In-memory rate limiter (Edge-compatible)
// ============================================

interface RateEntry {
  count: number
  resetAt: number
}

const rateLimitMap = new Map<string, RateEntry>()
let lastCleanup = Date.now()

function checkRateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now()

  // Cleanup old entries every 5 minutes
  if (now - lastCleanup > 5 * 60 * 1000) {
    lastCleanup = now
    for (const [k, v] of rateLimitMap.entries()) {
      if (now > v.resetAt) rateLimitMap.delete(k)
    }
  }

  const entry = rateLimitMap.get(key)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }

  if (entry.count >= max) {
    return false
  }

  entry.count++
  return true
}

// ============================================
// Token verification using Web Crypto API (Edge-compatible)
// ============================================

async function verifyToken(token: string): Promise<boolean> {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return false

    const [userId, timestampStr, signature] = parts
    const timestamp = parseInt(timestampStr, 10)

    // Check if token has expired
    if (Date.now() - timestamp > TOKEN_EXPIRY_MS) return false

    // Verify signature using Web Crypto API
    const encoder = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(ADMIN_SECRET),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    )

    const data = encoder.encode(userId + timestampStr)
    const signatureBuffer = await crypto.subtle.sign('HMAC', key, data)

    // Convert to hex string
    const expectedSignature = Array.from(new Uint8Array(signatureBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')

    return signature === expectedSignature
  } catch {
    return false
  }
}

function getTokenFromRequest(request: NextRequest): string | null {
  // Try Authorization: Bearer header
  const authHeader = request.headers.get('authorization')
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7)
  }

  // Try admin_token cookie
  const token = request.cookies.get('admin_token')?.value
  if (token) return token

  return null
}

// ============================================
// Get client IP
// ============================================

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  const realIp = request.headers.get('x-real-ip')
  if (realIp) return realIp.trim()
  return 'unknown'
}

// ============================================
// Middleware
// ============================================

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // ---- Rate limiting for public endpoints ----
  if (pathname === '/api/public/contact') {
    const ip = getClientIp(request)
    const limit = RATE_LIMITS.public_contact
    if (!checkRateLimit(`contact:${ip}`, limit.max, limit.windowMs)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }
  }

  if (pathname === '/api/public/newsletter') {
    const ip = getClientIp(request)
    const limit = RATE_LIMITS.public_newsletter
    if (!checkRateLimit(`newsletter:${ip}`, limit.max, limit.windowMs)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }
  }

  // ---- Admin API protection ----
  if (pathname.startsWith('/api/admin/')) {
    const ip = getClientIp(request)

    // Skip auth for login/logout endpoints, but apply stricter rate limiting
    if (pathname === '/api/admin/auth/login' || pathname === '/api/admin/auth/logout') {
      const limit = RATE_LIMITS.login
      if (!checkRateLimit(`login:${ip}`, limit.max, limit.windowMs)) {
        return NextResponse.json(
          { error: 'Too many login attempts. Please try again later.' },
          { status: 429 }
        )
      }
      // Also apply general admin rate limit
      const adminLimit = RATE_LIMITS.admin
      if (!checkRateLimit(`admin:${ip}`, adminLimit.max, adminLimit.windowMs)) {
        return NextResponse.json(
          { error: 'Too many requests. Please try again later.' },
          { status: 429 }
        )
      }
      return NextResponse.next()
    }

    // Apply admin rate limit
    const adminLimit = RATE_LIMITS.admin
    if (!checkRateLimit(`admin:${ip}`, adminLimit.max, adminLimit.windowMs)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    // Check request size for POST/PUT/PATCH
    const method = request.method
    if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
      const contentLength = request.headers.get('content-length')
      if (contentLength && parseInt(contentLength, 10) > MAX_BODY_SIZE) {
        return NextResponse.json(
          { error: 'Request body too large. Maximum size is 10MB.' },
          { status: 413 }
        )
      }
    }

    // Check authentication
    const token = getTokenFromRequest(request)
    if (!token || !(await verifyToken(token))) {
      return NextResponse.json(
        { error: 'Authentication required. Please log in.' },
        { status: 401 }
      )
    }

    // Add security headers for admin APIs
    const response = NextResponse.next()
    response.headers.set('X-Content-Type-Options', 'nosniff')
    response.headers.set('X-Frame-Options', 'DENY')
    response.headers.set('X-XSS-Protection', '1; mode=block')
    response.headers.delete('Access-Control-Allow-Origin')

    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/api/admin/:path*',
    '/api/public/contact',
    '/api/public/newsletter',
  ],
}
