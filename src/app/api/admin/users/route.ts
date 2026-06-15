import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { hashPassword } from '@/lib/auth'
import { userCreateSchema, userUpdateSchema } from '@/lib/validators'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const where = search ? { OR: [{ name: { contains: search } }, { email: { contains: search } }] } : {}
    const items = await db.user.findMany({ where, include: { role: true }, orderBy: { createdAt: 'desc' } })
    // Exclude passwords from ALL returned user objects
    const safeItems = items.map(({ password, ...rest }) => rest)
    return NextResponse.json({ items: safeItems, total: items.length })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = userCreateSchema.parse(body)

    // Check for duplicate email
    const existing = await db.user.findUnique({ where: { email: validatedData.email.toLowerCase().trim() } })
    if (existing) {
      return NextResponse.json(
        { error: 'A user with this email already exists.' },
        { status: 409 }
      )
    }

    // Hash password before storing
    const hashedPassword = await hashPassword(validatedData.password)

    const item = await db.user.create({
      data: {
        email: validatedData.email.toLowerCase().trim(),
        name: validatedData.name,
        password: hashedPassword,
        avatar: validatedData.avatar,
        roleId: validatedData.roleId,
        isActive: validatedData.isActive,
      },
      include: { role: true },
    })

    // Exclude password from response
    const { password: _password, ...userWithoutPassword } = item
    return NextResponse.json(userWithoutPassword, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.errors }, { status: 400 })
    }
    console.error('Create user error:', error)
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 })
  }
}
