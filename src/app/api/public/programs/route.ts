import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const degreeType = searchParams.get('degreeType') || ''
    const where: Record<string, unknown> = { isActive: true }
    if (degreeType) where.degreeType = degreeType

    const items = await db.program.findMany({
      where,
      include: {
        faculty: { select: { name: true } },
        department: { select: { name: true } },
      },
      orderBy: { order: 'asc' },
    })
    return NextResponse.json({ data: items })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch programs' }, { status: 500 })
  }
}
