import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const items = await db.event.findMany({
      where: { isPublished: true },
      orderBy: { startDate: 'asc' },
      include: { location: true },
    })
    return NextResponse.json({ data: items })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 })
  }
}
