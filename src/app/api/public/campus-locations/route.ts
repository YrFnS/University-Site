import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const items = await db.campusLocation.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
    })
    return NextResponse.json({ data: items })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch campus locations' }, { status: 500 })
  }
}
