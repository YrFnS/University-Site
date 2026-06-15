import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    const items = await db.researchCenter.findMany({
      where: { isActive: true },
      include: { publications: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ data: items })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch research centers' }, { status: 500 })
  }
}
