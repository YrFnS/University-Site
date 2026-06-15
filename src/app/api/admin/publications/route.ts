import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const researchCenterId = searchParams.get('researchCenterId') || ''
    const type = searchParams.get('type') || ''

    const where: Record<string, unknown> = {}
    if (search) where.OR = [{ title: { contains: search } }, { authors: { contains: search } }]
    if (researchCenterId) where.researchCenterId = researchCenterId
    if (type) where.type = type

    const [items, total] = await Promise.all([
      db.publication.findMany({
        where,
        include: { researchCenter: { select: { id: true, name: true } } },
        orderBy: { year: 'desc' },
      }),
      db.publication.count({ where }),
    ])

    return NextResponse.json({ items, total })
  } catch (error) {
    console.error('Error fetching publications:', error)
    return NextResponse.json({ error: 'Failed to fetch publications' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const item = await db.publication.create({ data: body })
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    console.error('Error creating publication:', error)
    return NextResponse.json({ error: 'Failed to create publication' }, { status: 500 })
  }
}
