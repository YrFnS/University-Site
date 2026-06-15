import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''

    const where = search
      ? { OR: [{ name: { contains: search } }, { slug: { contains: search } }] }
      : {}

    const [items, total] = await Promise.all([
      db.newsCategory.findMany({
        where,
        include: { _count: { select: { news: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      db.newsCategory.count({ where }),
    ])

    return NextResponse.json({ items, total })
  } catch (error) {
    console.error('Error fetching news categories:', error)
    return NextResponse.json({ error: 'Failed to fetch news categories' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const item = await db.newsCategory.create({ data: body })
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    console.error('Error creating news category:', error)
    return NextResponse.json({ error: 'Failed to create news category' }, { status: 500 })
  }
}
