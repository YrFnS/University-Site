/**
 * Input validation and sanitization utilities.
 * Provides functions to clean and validate user input to prevent XSS and injection attacks.
 */

/**
 * Strip all HTML tags and trim whitespace from a string.
 * Use for plain text fields (names, titles, etc.)
 */
export function sanitizeString(input: string): string {
  if (typeof input !== 'string') return ''
  return input
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/&nbsp;/gi, ' ') // Replace HTML entities
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#039;/gi, "'")
    .trim()
}

/**
 * Basic HTML sanitization - allow only safe tags.
 * Removes script tags, event handlers, and dangerous attributes.
 * Allows: p, br, b, i, em, strong, a, ul, ol, li, h1-h6, blockquote, code, pre
 */
export function sanitizeHtml(input: string): string {
  if (typeof input !== 'string') return ''

  const allowedTags = [
    'p', 'br', 'b', 'i', 'em', 'strong', 'a', 'ul', 'ol', 'li',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'code', 'pre',
    'span', 'div', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'img',
    'hr', 'sub', 'sup',
  ]

  const allowedAttributes: Record<string, string[]> = {
    a: ['href', 'title', 'target'],
    img: ['src', 'alt', 'width', 'height'],
    span: ['class'],
    div: ['class'],
    td: ['class', 'colspan', 'rowspan'],
    th: ['class', 'colspan', 'rowspan'],
  }

  // Remove script tags and their content
  let sanitized = input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')

  // Remove style tags and their content
  sanitized = sanitized.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')

  // Remove event handlers (onclick, onload, onerror, etc.)
  sanitized = sanitized.replace(/\s*on\w+\s*=\s*["'][^"']*["']/gi, '')
  sanitized = sanitized.replace(/\s*on\w+\s*=\s*\S+/gi, '')

  // Remove javascript: URLs
  sanitized = sanitized.replace(/href\s*=\s*["']javascript:[^"']*["']/gi, 'href="#"')
  sanitized = sanitized.replace(/src\s*=\s*["']javascript:[^"']*["']/gi, '')

  // Process each tag
  sanitized = sanitized.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>/g, (match, tagName) => {
    const lowerTag = tagName.toLowerCase()

    // Closing tags - always allow if the tag is in the allowed list
    if (match.startsWith('</')) {
      if (allowedTags.includes(lowerTag)) {
        return `</${lowerTag}>`
      }
      return ''
    }

    // Opening tags
    if (!allowedTags.includes(lowerTag)) {
      return ''
    }

    // For tags with allowed attributes, preserve them
    const allowedAttrs = allowedAttributes[lowerTag]
    if (!allowedAttrs || allowedAttrs.length === 0) {
      // No attributes allowed, return clean tag
      return `<${lowerTag}>`
    }

    // Extract allowed attributes
    const attrRegex = /([a-zA-Z-]+)\s*=\s*["']([^"']*)["']/g
    let cleanAttrs = ''
    let attrMatch: RegExpExecArray | null

    while ((attrMatch = attrRegex.exec(match)) !== null) {
      const attrName = attrMatch[1].toLowerCase()
      const attrValue = attrMatch[2]

      if (allowedAttrs.includes(attrName)) {
        // Extra safety: ensure no javascript: in href/src
        if ((attrName === 'href' || attrName === 'src') && attrValue.toLowerCase().includes('javascript:')) {
          continue
        }
        cleanAttrs += ` ${attrName}="${attrValue}"`
      }
    }

    return `<${lowerTag}${cleanAttrs}>`
  })

  return sanitized.trim()
}

/**
 * Validate email format.
 */
export function validateEmail(email: string): boolean {
  if (typeof email !== 'string') return false
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
  return emailRegex.test(email) && email.length <= 254
}

/**
 * Validate slug format (lowercase, hyphens, numbers only).
 */
export function validateSlug(slug: string): boolean {
  if (typeof slug !== 'string') return false
  const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
  return slugRegex.test(slug) && slug.length >= 1 && slug.length <= 200
}

/**
 * Validate if a string is a valid CUID (used by Prisma).
 */
export function validateId(id: string): boolean {
  if (typeof id !== 'string') return false
  // CUID format: starts with lowercase letter, followed by alphanumeric chars
  const cuidRegex = /^[a-z][a-z0-9]{7,}$/
  return cuidRegex.test(id)
}

/**
 * Validate password strength.
 * Requires at least 6 characters.
 */
export function validatePassword(password: string): { valid: boolean; message?: string } {
  if (typeof password !== 'string') {
    return { valid: false, message: 'Password is required' }
  }
  if (password.length < 6) {
    return { valid: false, message: 'Password must be at least 6 characters' }
  }
  if (password.length > 128) {
    return { valid: false, message: 'Password must be less than 128 characters' }
  }
  return { valid: true }
}
