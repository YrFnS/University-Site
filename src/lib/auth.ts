/**
 * Simple token-based admin authentication system.
 *
 * Token format: userId.timestamp.signature
 * Signature: HMAC-SHA256(SECRET, userId + timestamp)
 *
 * Authentication methods:
 * 1. Authorization: Bearer <token> header
 * 2. admin_token cookie
 */

import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import { db } from '@/lib/db'

const ADMIN_SECRET = process.env.ADMIN_TOKEN || 'al-noor-admin-2026-secure-token'
const TOKEN_EXPIRY_MS = 24 * 60 * 60 * 1000 // 24 hours

// ============================================
// Password hashing
// ============================================

/**
 * Hash a password using bcrypt.
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(password, salt)
}

/**
 * Verify a password against a bcrypt hash.
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

// ============================================
// Token generation and verification
// ============================================

/**
 * Generate an admin session token.
 * Format: userId.timestamp.signature
 */
export function generateToken(userId: string): string {
  const timestamp = Date.now().toString()
  const signature = crypto
    .createHmac('sha256', ADMIN_SECRET)
    .update(userId + timestamp)
    .digest('hex')
  return `${userId}.${timestamp}.${signature}`
}

/**
 * Verify and parse an admin session token.
 * Returns the userId if valid, null otherwise.
 */
export function verifyToken(token: string): { userId: string; issuedAt: number } | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    const [userId, timestampStr, signature] = parts
    const timestamp = parseInt(timestampStr, 10)

    // Check if token has expired
    if (Date.now() - timestamp > TOKEN_EXPIRY_MS) return null

    // Verify signature
    const expectedSignature = crypto
      .createHmac('sha256', ADMIN_SECRET)
      .update(userId + timestampStr)
      .digest('hex')

    if (signature !== expectedSignature) return null

    return { userId, issuedAt: timestamp }
  } catch {
    return null
  }
}

// ============================================
// Request authentication
// ============================================

export interface AuthResult {
  authenticated: boolean
  userId?: string
}

/**
 * Authenticate an admin request.
 * Checks both Authorization header and admin_token cookie.
 */
export async function authenticateAdmin(request: Request): Promise<AuthResult> {
  // Try Authorization: Bearer <token> header first
  const authHeader = request.headers.get('authorization')
  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.substring(7)
    const result = verifyToken(token)
    if (result) {
      // Verify user still exists and is active
      const user = await db.user.findUnique({
        where: { id: result.userId },
        select: { id: true, isActive: true },
      })
      if (user?.isActive) {
        return { authenticated: true, userId: result.userId }
      }
    }
  }

  // Try admin_token cookie
  const cookieHeader = request.headers.get('cookie')
  if (cookieHeader) {
    const cookies = Object.fromEntries(
      cookieHeader.split(';').map((c) => {
        const [key, ...v] = c.trim().split('=')
        return [key, v.join('=')]
      })
    )
    const token = cookies['admin_token']
    if (token) {
      const result = verifyToken(decodeURIComponent(token))
      if (result) {
        const user = await db.user.findUnique({
          where: { id: result.userId },
          select: { id: true, isActive: true },
        })
        if (user?.isActive) {
          return { authenticated: true, userId: result.userId }
        }
      }
    }
  }

  return { authenticated: false }
}

/**
 * Get the authenticated user (without password) from a request.
 */
export async function getAuthenticatedUser(request: Request) {
  const auth = await authenticateAdmin(request)
  if (!auth.authenticated || !auth.userId) return null

  const user = await db.user.findUnique({
    where: { id: auth.userId },
    include: { role: true },
  })

  if (!user || !user.isActive) return null

  const { password: _password, ...userWithoutPassword } = user
  return userWithoutPassword
}
