import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { heroSlideCreateSchema } from '@/lib/validators'

export async function GET() {
  try {
    const items = await db.heroSlide.findMany({ orderBy: { order: 'asc' } })
    return NextResponse.json({ items, total: items.length })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch hero slides' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = heroSlideCreateSchema.parse(body)
    const item = await db.heroSlide.create({ data: validatedData })
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to create hero slide' }, { status: 500 })
  }
}
