import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const type = searchParams.get('type') || ''
    const folderId = searchParams.get('folderId') || ''
    const page = parseInt(searchParams.get('page') || '1')
    const pageSize = parseInt(searchParams.get('pageSize') || '20')

    // Build where clause
    const where: Record<string, unknown> = {}
    if (search) {
      where.name = { contains: search }
    }
    if (type) {
      where.type = type
    }
    if (folderId) {
      where.folderId = folderId === 'root' ? null : folderId
    }

    const [items, total] = await Promise.all([
      db.mediaFile.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: {
          folder: {
            select: { id: true, name: true },
          },
        },
      }),
      db.mediaFile.count({ where }),
    ])

    return NextResponse.json({
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    })
  } catch (error) {
    console.error('Media fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch media' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, url, type, mimeType, size, width, height, alt, tags, folderId } = body

    if (!name || !url) {
      return NextResponse.json({ error: 'Name and URL are required' }, { status: 400 })
    }

    const item = await db.mediaFile.create({
      data: {
        name,
        url,
        type: type || 'document',
        mimeType: mimeType || 'application/octet-stream',
        size: size || 0,
        width: width || null,
        height: height || null,
        alt: alt || null,
        tags: tags || null,
        folderId: folderId || null,
      },
    })

    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    console.error('Media create error:', error)
    return NextResponse.json({ error: 'Failed to create media record' }, { status: 500 })
  }
}
