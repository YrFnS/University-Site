import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const items = await db.staffMember.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
      include: {
        faculty: { select: { id: true, name: true, slug: true } },
        department: { select: { id: true, name: true, slug: true } },
      },
    })
    return NextResponse.json({ data: items })
  } catch (error) {
    console.error('Public staff API error:', error)
    return NextResponse.json({ error: 'Failed to fetch staff' }, { status: 500 })
  }
}
