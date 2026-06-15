import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { hashPassword } from '@/lib/auth'
import { userUpdateSchema } from '@/lib/validators'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const item = await db.user.findUnique({
      where: { id },
      include: { role: true },
    })
    if (!item) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    // Exclude password from response
    const { password: _password, ...userWithoutPassword } = item
    return NextResponse.json(userWithoutPassword)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const validatedData = userUpdateSchema.parse(body)

    // Build the data object for Prisma
    const updateData: Record<string, unknown> = {}

    if (validatedData.email !== undefined) {
      const normalizedEmail = validatedData.email.toLowerCase().trim()
      // Check for duplicate email (if email is being changed)
      const existing = await db.user.findUnique({ where: { email: normalizedEmail } })
      if (existing && existing.id !== id) {
        return NextResponse.json(
          { error: 'A user with this email already exists.' },
          { status: 409 }
        )
      }
      updateData.email = normalizedEmail
    }

    if (validatedData.name !== undefined) {
      updateData.name = validatedData.name
    }

    if (validatedData.password !== undefined) {
      updateData.password = await hashPassword(validatedData.password)
    }

    if (validatedData.avatar !== undefined) {
      updateData.avatar = validatedData.avatar
    }

    if (validatedData.roleId !== undefined) {
      updateData.roleId = validatedData.roleId
    }

    if (validatedData.isActive !== undefined) {
      updateData.isActive = validatedData.isActive
    }

    const item = await db.user.update({
      where: { id },
      data: updateData,
      include: { role: true },
    })
    // Exclude password from response
    const { password: _password, ...userWithoutPassword } = item
    return NextResponse.json(userWithoutPassword)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.errors }, { status: 400 })
    }
    console.error('Update user error:', error)
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 })
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await db.user.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 })
  }
}
