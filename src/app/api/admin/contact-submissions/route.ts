import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const where = search ? { OR: [{ name: { contains: search } }, { email: { contains: search } }] } : {}
    const items = await db.contactSubmission.findMany({ where, orderBy: { createdAt: 'desc' } })
    return NextResponse.json({ items, total: items.length })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch contact submissions' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (id) {
      await db.contactSubmission.delete({ where: { id } })
      return NextResponse.json({ success: true })
    }
    return NextResponse.json({ error: 'ID required' }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete submission' }, { status: 500 })
  }
}
