import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { facultyCreateSchema } from '@/lib/validators'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')
    const skip = (page - 1) * limit

    const where = search
      ? { OR: [{ name: { contains: search } }, { slug: { contains: search } }] }
      : {}

    const [items, total] = await Promise.all([
      db.faculty.findMany({ where, include: { departments: { select: { id: true, name: true } } }, orderBy: { order: 'asc' }, skip, take: limit }),
      db.faculty.count({ where }),
    ])

    return NextResponse.json({ items, total, page, limit })
  } catch (error) {
    console.error('Faculties GET error:', error)
    return NextResponse.json({ error: 'Failed to fetch faculties' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = facultyCreateSchema.parse(body)
    const item = await db.faculty.create({ data: validatedData })
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.errors }, { status: 400 })
    }
    console.error('Faculty POST error:', error)
    return NextResponse.json({ error: 'Failed to create faculty' }, { status: 500 })
  }
}
