import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { unlink } from 'fs/promises'
import path from 'path'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const item = await db.mediaFile.findUnique({
      where: { id },
      include: { folder: { select: { id: true, name: true } } },
    })
    if (!item) {
      return NextResponse.json({ error: 'Media file not found' }, { status: 404 })
    }
    return NextResponse.json(item)
  } catch (error) {
    console.error('Media fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch media file' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { name, alt, tags, folderId } = body

    const existing = await db.mediaFile.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Media file not found' }, { status: 404 })
    }

    const item = await db.mediaFile.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(alt !== undefined && { alt }),
        ...(tags !== undefined && { tags }),
        ...(folderId !== undefined && { folderId }),
      },
    })

    return NextResponse.json(item)
  } catch (error) {
    console.error('Media update error:', error)
    return NextResponse.json({ error: 'Failed to update media file' }, { status: 500 })
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const existing = await db.mediaFile.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Media file not found' }, { status: 404 })
    }

    // Try to delete the physical file
    try {
      if (existing.url.startsWith('/uploads/')) {
        const filePath = path.join(process.cwd(), 'public', existing.url)
        await unlink(filePath)
      }
    } catch {
      // File might not exist on disk, continue with DB deletion
    }

    await db.mediaFile.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Media delete error:', error)
    return NextResponse.json({ error: 'Failed to delete media file' }, { status: 500 })
  }
}
