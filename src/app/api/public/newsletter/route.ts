import { NextRequest, NextResponse } from 'next/server'
import { sanitizeString, validateEmail } from '@/lib/validation'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    // Sanitize and validate email
    const sanitizedEmail = sanitizeString(email).toLowerCase().trim()

    if (!validateEmail(sanitizedEmail)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Length limit
    if (sanitizedEmail.length > 254) {
      return NextResponse.json(
        { error: 'Email is too long' },
        { status: 400 }
      )
    }

    // For now, just validate and return success
    // TODO: Store in NewsletterSubscription model when added
    return NextResponse.json(
      { message: 'Successfully subscribed to the newsletter', email: sanitizedEmail },
      { status: 200 }
    )
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    )
  }
}
