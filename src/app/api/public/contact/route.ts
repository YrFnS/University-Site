import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { sanitizeString, validateEmail } from '@/lib/validation'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 })
    }

    // Validate email format
    if (!validateEmail(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 })
    }

    // Sanitize all text inputs to prevent XSS
    const sanitizedName = sanitizeString(name)
    const sanitizedSubject = subject ? sanitizeString(subject) : null
    const sanitizedMessage = sanitizeString(message)
    const sanitizedPhone = phone ? sanitizeString(phone) : null

    // Length limits
    if (sanitizedName.length > 200) {
      return NextResponse.json({ error: 'Name must be 200 characters or less' }, { status: 400 })
    }
    if (sanitizedSubject && sanitizedSubject.length > 500) {
      return NextResponse.json({ error: 'Subject must be 500 characters or less' }, { status: 400 })
    }
    if (sanitizedMessage.length > 10000) {
      return NextResponse.json({ error: 'Message must be 10000 characters or less' }, { status: 400 })
    }

    const item = await db.contactSubmission.create({
      data: {
        name: sanitizedName,
        email: email.toLowerCase().trim(),
        phone: sanitizedPhone,
        subject: sanitizedSubject,
        message: sanitizedMessage,
      }
    })
    return NextResponse.json({ success: true, id: item.id }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit contact form' }, { status: 500 })
  }
}
