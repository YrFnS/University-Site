import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')
    const skip = (page - 1) * limit
    const entityType = searchParams.get('entityType') || ''

    const where: Record<string, unknown> = {}
    if (search) {
      where.OR = [
        { metaTitle: { contains: search } },
        { entityType: { contains: search } },
        { entityId: { contains: search } },
      ]
    }
    if (entityType) {
      where.entityType = entityType
    }

    const [items, total] = await Promise.all([
      db.sEO.findMany({ where, orderBy: { updatedAt: 'desc' }, skip, take: limit }),
      db.sEO.count({ where }),
    ])

    return NextResponse.json({ items, total, page, limit })
  } catch (error) {
    console.error('SEO GET error:', error)
    return NextResponse.json({ error: 'Failed to fetch SEO entries' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Check if entityId already has an SEO entry
    const existing = await db.sEO.findUnique({ where: { entityId: body.entityId } })
    if (existing) {
      return NextResponse.json({ error: 'An SEO entry already exists for this entity' }, { status: 409 })
    }

    const item = await db.sEO.create({ data: body })
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    console.error('SEO POST error:', error)
    return NextResponse.json({ error: 'Failed to create SEO entry' }, { status: 500 })
  }
}
