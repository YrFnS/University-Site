import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { careerCreateSchema } from '@/lib/validators'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const where = search ? { OR: [{ title: { contains: search } }, { department: { contains: search } }] } : {}
    const items = await db.career.findMany({ where, orderBy: { createdAt: 'desc' } })
    return NextResponse.json({ items, total: items.length })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch careers' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = careerCreateSchema.parse(body)
    const item = await db.career.create({ data: validatedData })
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to create career' }, { status: 500 })
  }
}
