import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { programCreateSchema } from '@/lib/validators'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const departmentId = searchParams.get('departmentId') || ''
    const degreeType = searchParams.get('degreeType') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')
    const skip = (page - 1) * limit

    const where: Record<string, unknown> = {}
    if (search) where.OR = [{ name: { contains: search } }, { slug: { contains: search } }]
    if (departmentId) where.departmentId = departmentId
    if (degreeType) where.degreeType = degreeType

    const [items, total] = await Promise.all([
      db.program.findMany({ where, include: { faculty: { select: { id: true, name: true } }, department: { select: { id: true, name: true } } }, orderBy: { order: 'asc' }, skip, take: limit }),
      db.program.count({ where }),
    ])

    return NextResponse.json({ items, total, page, limit })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch programs' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = programCreateSchema.parse(body)
    const item = await db.program.create({ data: validatedData })
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to create program' }, { status: 500 })
  }
}
