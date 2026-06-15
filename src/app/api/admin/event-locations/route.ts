import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''

    const where = search
      ? { OR: [{ name: { contains: search } }, { address: { contains: search } }] }
      : {}

    const [items, total] = await Promise.all([
      db.eventLocation.findMany({
        where,
        include: { _count: { select: { events: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      db.eventLocation.count({ where }),
    ])

    return NextResponse.json({ items, total })
  } catch (error) {
    console.error('Error fetching event locations:', error)
    return NextResponse.json({ error: 'Failed to fetch event locations' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const item = await db.eventLocation.create({ data: body })
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    console.error('Error creating event location:', error)
    return NextResponse.json({ error: 'Failed to create event location' }, { status: 500 })
  }
}
