import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const parentId = searchParams.get('parentId') || undefined

    const where: Record<string, unknown> = {}
    if (parentId === 'root' || parentId === '') {
      where.parentId = null
    } else if (parentId) {
      where.parentId = parentId
    }

    const folders = await db.mediaFolder.findMany({
      where,
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { files: true, children: true },
        },
      },
    })

    return NextResponse.json({ folders })
  } catch (error) {
    console.error('Folders fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch folders' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, parentId } = body

    if (!name) {
      return NextResponse.json({ error: 'Folder name is required' }, { status: 400 })
    }

    const folder = await db.mediaFolder.create({
      data: {
        name,
        parentId: parentId || null,
      },
      include: {
        _count: {
          select: { files: true, children: true },
        },
      },
    })

    return NextResponse.json(folder, { status: 201 })
  } catch (error) {
    console.error('Folder create error:', error)
    return NextResponse.json({ error: 'Failed to create folder' }, { status: 500 })
  }
}
